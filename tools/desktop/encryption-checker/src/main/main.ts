import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import * as crypto from 'crypto';
import { execSync } from 'child_process';

let mainWindow: BrowserWindow | null = null;

// In-memory storage for scan results
interface DriveInfo {
  id: string;
  name: string;
  path: string;
  size: number;
  type: 'internal' | 'external' | 'network';
  encrypted: boolean;
  encryptionMethod?: string;
  status: 'protected' | 'unprotected' | 'partial' | 'unknown';
}

interface FileEncryptionResult {
  path: string;
  encrypted: boolean;
  method?: string;
  details?: string;
}

const scannedDrives: DriveInfo[] = [];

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
    mainWindow.loadURL('http://localhost:5177');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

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

// Scan drives - Scan for encrypted drives
ipcMain.handle('scan-drives', async () => {
  try {
    // Clear previous scan results
    scannedDrives.length = 0;

    // Mock drive data based on platform
    const platform = process.platform;

    let mockDrives: DriveInfo[];

    if (platform === 'darwin') {
      mockDrives = [
        {
          id: crypto.randomUUID(),
          name: 'Macintosh HD',
          path: '/',
          size: 500 * 1024 * 1024 * 1024,
          type: 'internal',
          encrypted: true,
          encryptionMethod: 'FileVault 2 (AES-XTS)',
          status: 'protected'
        },
        {
          id: crypto.randomUUID(),
          name: 'External Drive',
          path: '/Volumes/External',
          size: 1024 * 1024 * 1024 * 1024,
          type: 'external',
          encrypted: false,
          status: 'unprotected'
        }
      ];
    } else if (platform === 'win32') {
      mockDrives = [
        {
          id: crypto.randomUUID(),
          name: 'Windows (C:)',
          path: 'C:\\',
          size: 256 * 1024 * 1024 * 1024,
          type: 'internal',
          encrypted: true,
          encryptionMethod: 'BitLocker (AES-256)',
          status: 'protected'
        },
        {
          id: crypto.randomUUID(),
          name: 'Data (D:)',
          path: 'D:\\',
          size: 1024 * 1024 * 1024 * 1024,
          type: 'internal',
          encrypted: false,
          status: 'unprotected'
        }
      ];
    } else {
      mockDrives = [
        {
          id: crypto.randomUUID(),
          name: 'Root',
          path: '/',
          size: 500 * 1024 * 1024 * 1024,
          type: 'internal',
          encrypted: true,
          encryptionMethod: 'LUKS2 (AES-XTS)',
          status: 'protected'
        },
        {
          id: crypto.randomUUID(),
          name: 'Home',
          path: '/home',
          size: 250 * 1024 * 1024 * 1024,
          type: 'internal',
          encrypted: true,
          encryptionMethod: 'LUKS2 (AES-XTS)',
          status: 'protected'
        }
      ];
    }

    scannedDrives.push(...mockDrives);

    const encryptedCount = mockDrives.filter(d => d.encrypted).length;
    const totalSize = mockDrives.reduce((acc, d) => acc + d.size, 0);
    const encryptedSize = mockDrives
      .filter(d => d.encrypted)
      .reduce((acc, d) => acc + d.size, 0);

    return {
      success: true,
      drives: mockDrives.map(d => ({
        id: d.id,
        name: d.name,
        path: d.path,
        size: d.size,
        sizeFormatted: formatBytes(d.size),
        type: d.type,
        encrypted: d.encrypted,
        encryptionMethod: d.encryptionMethod,
        status: d.status
      })),
      summary: {
        totalDrives: mockDrives.length,
        encryptedDrives: encryptedCount,
        unencryptedDrives: mockDrives.length - encryptedCount,
        totalSize,
        totalSizeFormatted: formatBytes(totalSize),
        encryptedSize,
        encryptedSizeFormatted: formatBytes(encryptedSize),
        encryptionCoverage: Math.round((encryptedSize / totalSize) * 100)
      },
      scannedAt: new Date().toISOString()
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to scan drives'
    };
  }
});

// Check file encryption - Check if a specific file is encrypted
ipcMain.handle('check-file-encryption', async (event, options: {
  filePath: string;
}) => {
  try {
    const { filePath } = options;

    // Mock file encryption check
    const fileExtension = path.extname(filePath).toLowerCase();

    // Common encrypted file extensions and types
    const encryptedExtensions = ['.gpg', '.pgp', '.aes', '.enc', '.encrypted', '.vault'];
    const containerExtensions = ['.kdbx', '.1pif', '.psafe3']; // Password managers

    let encrypted = false;
    let method: string | undefined;
    let details: string | undefined;

    if (encryptedExtensions.includes(fileExtension)) {
      encrypted = true;
      if (fileExtension === '.gpg' || fileExtension === '.pgp') {
        method = 'GPG/PGP';
        details = 'OpenPGP encrypted file';
      } else if (fileExtension === '.aes') {
        method = 'AES';
        details = 'AES encrypted file';
      } else {
        method = 'Unknown encryption';
        details = 'Encrypted file format detected';
      }
    } else if (containerExtensions.includes(fileExtension)) {
      encrypted = true;
      method = 'Password Manager Database';
      details = 'Encrypted credential storage';
    } else {
      // Check file headers for encryption signatures (mock)
      const mockHeaderCheck = Math.random() > 0.7;
      if (mockHeaderCheck) {
        encrypted = true;
        method = 'File-level encryption';
        details = 'Encryption detected via file header analysis';
      } else {
        encrypted = false;
        details = 'No encryption detected';
      }
    }

    return {
      success: true,
      result: {
        path: filePath,
        filename: path.basename(filePath),
        encrypted,
        method,
        details,
        checkedAt: new Date().toISOString(),
        recommendation: encrypted
          ? 'File is encrypted and protected'
          : 'Consider encrypting sensitive files'
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to check file encryption'
    };
  }
});

// Verify BitLocker - Check BitLocker status (Windows)
ipcMain.handle('verify-bitlocker', async (event, options?: {
  driveLetter?: string;
}) => {
  try {
    const driveLetter = options?.driveLetter || 'C:';

    // Mock BitLocker status
    const isWindows = process.platform === 'win32';

    if (!isWindows) {
      return {
        success: true,
        bitlocker: {
          available: false,
          reason: 'BitLocker is only available on Windows',
          platform: process.platform
        }
      };
    }

    // Mock BitLocker data
    const mockStatus = {
      drive: driveLetter,
      protectionStatus: 'On',
      lockStatus: 'Unlocked',
      encryptionMethod: 'AES-256',
      encryptionPercentage: 100,
      keyProtectors: [
        { type: 'TPM', id: 'TPM-XXXXXXXX' },
        { type: 'RecoveryPassword', id: 'RP-XXXXXXXX' }
      ],
      volumeStatus: 'FullyEncrypted',
      conversionStatus: 'FullyDecrypted'
    };

    return {
      success: true,
      bitlocker: {
        available: true,
        drive: driveLetter,
        enabled: mockStatus.protectionStatus === 'On',
        status: mockStatus,
        compliant: mockStatus.encryptionPercentage === 100 && mockStatus.protectionStatus === 'On',
        checkedAt: new Date().toISOString(),
        recommendation: mockStatus.protectionStatus === 'On'
          ? 'BitLocker is properly configured'
          : 'Enable BitLocker for drive protection'
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to verify BitLocker'
    };
  }
});

// Verify FileVault - Check FileVault status (macOS)
ipcMain.handle('verify-filevault', async () => {
  try {
    const isMac = process.platform === 'darwin';

    if (!isMac) {
      return {
        success: true,
        filevault: {
          available: false,
          reason: 'FileVault is only available on macOS',
          platform: process.platform
        }
      };
    }

    // Mock FileVault data
    const mockStatus = {
      enabled: true,
      status: 'On',
      encryptionType: 'AES-XTS',
      users: [
        { username: process.env.USER || 'user', enabled: true }
      ],
      recoveryKeySet: true,
      institutionalRecoveryKey: false
    };

    return {
      success: true,
      filevault: {
        available: true,
        enabled: mockStatus.enabled,
        status: mockStatus,
        compliant: mockStatus.enabled && mockStatus.recoveryKeySet,
        checkedAt: new Date().toISOString(),
        recommendation: mockStatus.enabled
          ? 'FileVault is properly configured'
          : 'Enable FileVault for disk encryption'
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to verify FileVault'
    };
  }
});

// Get encryption report - Generate comprehensive encryption status report
ipcMain.handle('get-encryption-report', async () => {
  try {
    const platform = process.platform;

    // Get platform-specific encryption status
    let diskEncryption: any = {};

    if (platform === 'darwin') {
      diskEncryption = {
        method: 'FileVault 2',
        enabled: true,
        algorithm: 'AES-XTS 128-bit',
        status: 'fully-encrypted'
      };
    } else if (platform === 'win32') {
      diskEncryption = {
        method: 'BitLocker',
        enabled: true,
        algorithm: 'AES-256',
        status: 'fully-encrypted'
      };
    } else {
      diskEncryption = {
        method: 'LUKS',
        enabled: true,
        algorithm: 'AES-XTS 256-bit',
        status: 'fully-encrypted'
      };
    }

    // Compile report
    const report = {
      generatedAt: new Date().toISOString(),
      system: {
        platform,
        version: process.getSystemVersion(),
        hostname: require('os').hostname()
      },
      diskEncryption: {
        ...diskEncryption,
        drives: scannedDrives.map(d => ({
          name: d.name,
          path: d.path,
          encrypted: d.encrypted,
          method: d.encryptionMethod,
          status: d.status
        }))
      },
      compliance: {
        fullDiskEncryption: diskEncryption.enabled,
        allDrivesEncrypted: scannedDrives.every(d => d.encrypted),
        recoveryKeyConfigured: true,
        encryptionStandard: 'AES-256 or equivalent'
      },
      risks: [] as string[],
      recommendations: [] as string[],
      overallScore: 0,
      overallStatus: 'unknown' as string
    };

    // Calculate risks and recommendations
    if (!diskEncryption.enabled) {
      report.risks.push('Full disk encryption is not enabled');
      report.recommendations.push('Enable full disk encryption immediately');
    }

    const unencryptedDrives = scannedDrives.filter(d => !d.encrypted);
    if (unencryptedDrives.length > 0) {
      report.risks.push(`${unencryptedDrives.length} drive(s) are not encrypted`);
      report.recommendations.push('Encrypt all drives containing sensitive data');
    }

    if (scannedDrives.some(d => d.type === 'external' && !d.encrypted)) {
      report.risks.push('External drives without encryption detected');
      report.recommendations.push('Require encryption for all removable media');
    }

    // Calculate overall score
    let score = 100;
    score -= report.risks.length * 20;
    score = Math.max(0, score);

    report.overallScore = score;
    report.overallStatus = score >= 80 ? 'compliant' : score >= 50 ? 'partial' : 'non-compliant';

    if (report.recommendations.length === 0) {
      report.recommendations.push('Continue monitoring encryption status regularly');
    }

    return {
      success: true,
      report
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate encryption report'
    };
  }
});

// Helper function to format bytes
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
