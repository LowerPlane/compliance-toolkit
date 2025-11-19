import { app, BrowserWindow, ipcMain, desktopCapturer, screen } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import * as crypto from 'crypto';

let mainWindow: BrowserWindow | null = null;

// In-memory storage for captured screenshots
interface CaptureRecord {
  id: string;
  timestamp: string;
  type: 'screen' | 'window' | 'region';
  filename: string;
  filepath: string;
  metadata: {
    width: number;
    height: number;
    format: string;
    hash: string;
    annotations?: string[];
    watermark?: string;
  };
}

const captures: CaptureRecord[] = [];
const capturesDir = path.join(app.getPath('userData'), 'captures');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5175');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  // Ensure captures directory exists
  if (!fs.existsSync(capturesDir)) {
    fs.mkdirSync(capturesDir, { recursive: true });
  }
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers

// Capture screenshot - Capture screen/window/region
ipcMain.handle('capture-screenshot', async (event, options: {
  type: 'screen' | 'window' | 'region';
  sourceId?: string;
  region?: { x: number; y: number; width: number; height: number };
}) => {
  try {
    const { type, sourceId, region } = options;

    // Get available sources
    const sources = await desktopCapturer.getSources({
      types: type === 'window' ? ['window'] : ['screen'],
      thumbnailSize: { width: 1920, height: 1080 }
    });

    if (sources.length === 0) {
      return { success: false, error: 'No capture sources available' };
    }

    // Select the source
    const source = sourceId
      ? sources.find(s => s.id === sourceId) || sources[0]
      : sources[0];

    // Generate capture data (mock for demonstration)
    const captureId = crypto.randomUUID();
    const timestamp = new Date().toISOString();
    const filename = `capture_${captureId}.png`;
    const filepath = path.join(capturesDir, filename);

    // In a real implementation, this would capture actual screen content
    // For mock, we create a placeholder
    const mockImageData = Buffer.from('mock-screenshot-data-' + captureId);
    const hash = crypto.createHash('sha256').update(mockImageData).digest('hex');

    // Simulate saving the file
    fs.writeFileSync(filepath, mockImageData);

    const captureRecord: CaptureRecord = {
      id: captureId,
      timestamp,
      type,
      filename,
      filepath,
      metadata: {
        width: region?.width || 1920,
        height: region?.height || 1080,
        format: 'png',
        hash,
      }
    };

    captures.push(captureRecord);

    return {
      success: true,
      capture: {
        id: captureId,
        timestamp,
        type,
        filename,
        sourceName: source.name,
        dimensions: {
          width: captureRecord.metadata.width,
          height: captureRecord.metadata.height
        },
        hash
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to capture screenshot'
    };
  }
});

// Annotate image - Add annotations to captured image
ipcMain.handle('annotate-image', async (event, options: {
  captureId: string;
  annotations: Array<{
    type: 'rectangle' | 'arrow' | 'text' | 'highlight' | 'blur';
    coordinates: { x: number; y: number; width?: number; height?: number };
    color?: string;
    text?: string;
  }>;
}) => {
  try {
    const { captureId, annotations } = options;

    const capture = captures.find(c => c.id === captureId);
    if (!capture) {
      return { success: false, error: 'Capture not found' };
    }

    // Store annotations in metadata
    capture.metadata.annotations = annotations.map(a =>
      `${a.type}@(${a.coordinates.x},${a.coordinates.y})${a.text ? ':' + a.text : ''}`
    );

    return {
      success: true,
      message: `Added ${annotations.length} annotation(s) to capture`,
      captureId,
      annotationCount: annotations.length,
      annotations: capture.metadata.annotations
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to annotate image'
    };
  }
});

// Save evidence - Save capture with metadata
ipcMain.handle('save-evidence', async (event, options: {
  captureId: string;
  metadata: {
    title: string;
    description?: string;
    tags?: string[];
    caseId?: string;
    auditor?: string;
  };
  outputPath?: string;
}) => {
  try {
    const { captureId, metadata, outputPath } = options;

    const capture = captures.find(c => c.id === captureId);
    if (!capture) {
      return { success: false, error: 'Capture not found' };
    }

    const evidencePackage = {
      captureId,
      timestamp: capture.timestamp,
      captureType: capture.type,
      imageFile: capture.filename,
      imageHash: capture.metadata.hash,
      dimensions: {
        width: capture.metadata.width,
        height: capture.metadata.height
      },
      annotations: capture.metadata.annotations || [],
      watermark: capture.metadata.watermark,
      metadata: {
        ...metadata,
        savedAt: new Date().toISOString(),
        savedBy: process.env.USER || 'unknown'
      },
      chainOfCustody: {
        created: capture.timestamp,
        saved: new Date().toISOString(),
        system: {
          os: process.platform,
          hostname: require('os').hostname(),
          version: process.getSystemVersion()
        }
      }
    };

    // Save metadata file
    const metadataFilename = `evidence_${captureId}.json`;
    const metadataPath = outputPath
      ? path.join(outputPath, metadataFilename)
      : path.join(capturesDir, metadataFilename);

    fs.writeFileSync(metadataPath, JSON.stringify(evidencePackage, null, 2));

    return {
      success: true,
      evidence: {
        id: captureId,
        metadataPath,
        imagePath: capture.filepath,
        package: evidencePackage
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to save evidence'
    };
  }
});

// Get captures - List all captured screenshots
ipcMain.handle('get-captures', async (event, options?: {
  limit?: number;
  offset?: number;
  filter?: {
    type?: 'screen' | 'window' | 'region';
    startDate?: string;
    endDate?: string;
  };
}) => {
  try {
    let filteredCaptures = [...captures];

    // Apply filters
    if (options?.filter) {
      const { type, startDate, endDate } = options.filter;

      if (type) {
        filteredCaptures = filteredCaptures.filter(c => c.type === type);
      }

      if (startDate) {
        filteredCaptures = filteredCaptures.filter(c =>
          new Date(c.timestamp) >= new Date(startDate)
        );
      }

      if (endDate) {
        filteredCaptures = filteredCaptures.filter(c =>
          new Date(c.timestamp) <= new Date(endDate)
        );
      }
    }

    // Sort by timestamp descending
    filteredCaptures.sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    // Apply pagination
    const offset = options?.offset || 0;
    const limit = options?.limit || 50;
    const paginatedCaptures = filteredCaptures.slice(offset, offset + limit);

    return {
      success: true,
      captures: paginatedCaptures.map(c => ({
        id: c.id,
        timestamp: c.timestamp,
        type: c.type,
        filename: c.filename,
        dimensions: {
          width: c.metadata.width,
          height: c.metadata.height
        },
        hasAnnotations: (c.metadata.annotations?.length || 0) > 0,
        hasWatermark: !!c.metadata.watermark,
        hash: c.metadata.hash
      })),
      total: filteredCaptures.length,
      offset,
      limit
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get captures'
    };
  }
});

// Add watermark - Add watermark to image
ipcMain.handle('add-watermark', async (event, options: {
  captureId: string;
  watermark: {
    text?: string;
    imagePath?: string;
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
    opacity?: number;
  };
}) => {
  try {
    const { captureId, watermark } = options;

    const capture = captures.find(c => c.id === captureId);
    if (!capture) {
      return { success: false, error: 'Capture not found' };
    }

    // Store watermark info
    const watermarkText = watermark.text || `Confidential - ${new Date().toISOString()}`;
    capture.metadata.watermark = watermarkText;

    return {
      success: true,
      message: 'Watermark added successfully',
      captureId,
      watermark: {
        text: watermarkText,
        position: watermark.position,
        opacity: watermark.opacity || 0.5,
        appliedAt: new Date().toISOString()
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to add watermark'
    };
  }
});
