import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;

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
    mainWindow.loadURL('http://localhost:5176');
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

// IPC handlers for asset-inventory

// Scan hardware components
ipcMain.handle('scan-hardware', async () => {
  console.log('Scanning hardware components...');

  // Mock hardware scan response
  return {
    success: true,
    hardware: {
      cpu: {
        model: 'Intel Core i7-12700K',
        cores: 12,
        threads: 20,
        baseSpeed: '3.6 GHz',
        maxSpeed: '5.0 GHz',
        architecture: 'x64',
      },
      memory: {
        total: '32 GB',
        type: 'DDR4',
        speed: '3200 MHz',
        slots: 4,
        usedSlots: 2,
        modules: [
          { slot: 1, size: '16 GB', manufacturer: 'Corsair' },
          { slot: 2, size: '16 GB', manufacturer: 'Corsair' },
        ],
      },
      storage: [
        {
          name: 'Samsung SSD 980 PRO',
          type: 'NVMe SSD',
          capacity: '1 TB',
          usedSpace: '456 GB',
          health: 'Good',
          serialNumber: 'S5XXXX123456',
        },
        {
          name: 'Seagate Barracuda',
          type: 'HDD',
          capacity: '4 TB',
          usedSpace: '2.1 TB',
          health: 'Good',
          serialNumber: 'WD-XXXXX789012',
        },
      ],
      gpu: {
        model: 'NVIDIA GeForce RTX 3080',
        vram: '10 GB',
        driver: '535.154.05',
      },
      network: [
        {
          name: 'Intel I225-V',
          type: 'Ethernet',
          mac: '00:1A:2B:3C:4D:5E',
          speed: '2.5 Gbps',
        },
        {
          name: 'Intel Wi-Fi 6 AX201',
          type: 'Wireless',
          mac: '00:1A:2B:3C:4D:5F',
          speed: '2.4 Gbps',
        },
      ],
      motherboard: {
        manufacturer: 'ASUS',
        model: 'ROG STRIX Z690-A',
        bios: 'Version 2401',
        serialNumber: 'MB123456789',
      },
    },
    scanDate: new Date().toISOString(),
  };
});

// Scan installed software
ipcMain.handle('scan-software', async () => {
  console.log('Scanning installed software...');

  // Mock software scan response
  return {
    success: true,
    software: [
      {
        name: 'Visual Studio Code',
        version: '1.85.1',
        publisher: 'Microsoft',
        installDate: '2024-01-15',
        size: '350 MB',
        type: 'Application',
        autoUpdate: true,
      },
      {
        name: 'Google Chrome',
        version: '120.0.6099.129',
        publisher: 'Google LLC',
        installDate: '2023-12-20',
        size: '420 MB',
        type: 'Browser',
        autoUpdate: true,
      },
      {
        name: 'Node.js',
        version: '20.10.0',
        publisher: 'OpenJS Foundation',
        installDate: '2024-01-10',
        size: '85 MB',
        type: 'Runtime',
        autoUpdate: false,
      },
      {
        name: 'Docker Desktop',
        version: '4.26.1',
        publisher: 'Docker Inc.',
        installDate: '2024-01-05',
        size: '1.2 GB',
        type: 'DevTool',
        autoUpdate: true,
      },
      {
        name: 'Slack',
        version: '4.35.126',
        publisher: 'Slack Technologies',
        installDate: '2023-11-28',
        size: '280 MB',
        type: 'Communication',
        autoUpdate: true,
      },
      {
        name: 'PostgreSQL',
        version: '16.1',
        publisher: 'PostgreSQL Global Development Group',
        installDate: '2024-01-08',
        size: '520 MB',
        type: 'Database',
        autoUpdate: false,
      },
    ],
    totalInstalled: 156,
    needsUpdate: 12,
    scanDate: new Date().toISOString(),
  };
});

// Get full inventory
ipcMain.handle('get-inventory', async () => {
  console.log('Getting full inventory...');

  // Mock full inventory response
  return {
    success: true,
    inventory: {
      id: `inv-${Date.now()}`,
      hostname: 'workstation-001',
      domain: 'corp.example.com',
      lastScan: new Date().toISOString(),
      hardware: {
        cpu: 'Intel Core i7-12700K',
        memory: '32 GB DDR4',
        storage: '5 TB (1 TB SSD + 4 TB HDD)',
        gpu: 'NVIDIA RTX 3080',
      },
      software: {
        totalInstalled: 156,
        applications: 89,
        systemComponents: 67,
        needsUpdate: 12,
        unauthorized: 0,
      },
      security: {
        antivirus: 'Windows Defender',
        firewall: 'Enabled',
        encryption: 'BitLocker (C:)',
        lastPatch: '2024-01-18',
      },
      compliance: {
        status: 'Compliant',
        lastAudit: '2024-01-15',
        issues: 0,
      },
      tags: ['development', 'engineering', 'primary'],
      owner: 'john.doe@example.com',
      department: 'Engineering',
      location: 'Building A, Floor 3',
    },
  };
});

// Export to CSV/JSON
ipcMain.handle('export-inventory', async (event, options: { format: string; path: string }) => {
  console.log(`Exporting inventory to ${options.path} as ${options.format}...`);

  const exportPath = options.path || `/tmp/asset-inventory-${Date.now()}.${options.format}`;

  return {
    success: true,
    export: {
      path: exportPath,
      format: options.format,
      size: options.format === 'json' ? '1.2 MB' : '856 KB',
      exportedAt: new Date().toISOString(),
      recordCount: 156,
      includes: [
        'Hardware Components',
        'Software Inventory',
        'Security Status',
        'Compliance Data',
        'Asset Tags',
      ],
    },
    message: `Inventory exported successfully to ${exportPath}`,
  };
});

// Compare against baseline
ipcMain.handle('compare-baseline', async (event, baselineId: string) => {
  console.log(`Comparing against baseline: ${baselineId}...`);

  // Mock baseline comparison response
  return {
    success: true,
    comparison: {
      baselineId: baselineId || 'baseline-2024-01',
      baselineDate: '2024-01-01',
      currentDate: new Date().toISOString(),
      changes: {
        hardware: {
          added: [],
          removed: [],
          modified: [
            {
              component: 'Memory',
              previous: '16 GB',
              current: '32 GB',
              changeDate: '2024-01-15',
            },
          ],
        },
        software: {
          added: [
            {
              name: 'Docker Desktop',
              version: '4.26.1',
              installDate: '2024-01-05',
            },
            {
              name: 'PostgreSQL',
              version: '16.1',
              installDate: '2024-01-08',
            },
          ],
          removed: [
            {
              name: 'MySQL Workbench',
              version: '8.0.32',
              removeDate: '2024-01-07',
            },
          ],
          updated: [
            {
              name: 'Visual Studio Code',
              previousVersion: '1.84.2',
              currentVersion: '1.85.1',
              updateDate: '2024-01-15',
            },
            {
              name: 'Google Chrome',
              previousVersion: '119.0.6045.199',
              currentVersion: '120.0.6099.129',
              updateDate: '2024-01-10',
            },
          ],
        },
      },
      summary: {
        totalChanges: 6,
        hardwareChanges: 1,
        softwareAdded: 2,
        softwareRemoved: 1,
        softwareUpdated: 2,
        complianceImpact: 'None',
      },
      approved: true,
    },
  };
});

// Add tags to assets
ipcMain.handle('tag-asset', async (event, options: { assetId: string; tags: string[] }) => {
  console.log(`Tagging asset ${options.assetId} with: ${options.tags.join(', ')}...`);

  // Mock tag operation response
  return {
    success: true,
    asset: {
      id: options.assetId,
      previousTags: ['development', 'engineering'],
      currentTags: [...new Set(['development', 'engineering', ...options.tags])],
      taggedAt: new Date().toISOString(),
      taggedBy: 'current-user@example.com',
    },
    message: `Successfully added tags to asset ${options.assetId}`,
  };
});
