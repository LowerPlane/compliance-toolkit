import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import * as crypto from 'crypto';

let mainWindow: BrowserWindow | null = null;

// In-memory storage for backup records and schedules
interface BackupRecord {
  id: string;
  path: string;
  filename: string;
  size: number;
  created: string;
  modified: string;
  type: 'full' | 'incremental' | 'differential' | 'archive';
  hash?: string;
  verified?: boolean;
  lastVerified?: string;
}

interface VerificationSchedule {
  id: string;
  backupPath: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  nextRun: string;
  enabled: boolean;
}

const backups: BackupRecord[] = [];
const schedules: VerificationSchedule[] = [];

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

// IPC Handlers

// Scan backups - Scan for backup files in specified directories
ipcMain.handle('scan-backups', async (event, options: {
  paths: string[];
  extensions?: string[];
  recursive?: boolean;
}) => {
  try {
    const { paths, extensions = ['.bak', '.backup', '.zip', '.tar', '.gz', '.7z'], recursive = true } = options;

    const foundBackups: BackupRecord[] = [];

    for (const scanPath of paths) {
      // Mock scanning - in real implementation would scan actual directories
      // Generate mock backup files for demonstration
      const mockBackups = [
        {
          filename: 'database_backup_2024_01.sql.gz',
          type: 'full' as const,
          size: 1024 * 1024 * 500
        },
        {
          filename: 'system_backup_incremental.tar.gz',
          type: 'incremental' as const,
          size: 1024 * 1024 * 150
        },
        {
          filename: 'user_data_backup.zip',
          type: 'archive' as const,
          size: 1024 * 1024 * 2000
        },
        {
          filename: 'config_backup_differential.bak',
          type: 'differential' as const,
          size: 1024 * 1024 * 50
        }
      ];

      for (const mockBackup of mockBackups) {
        const backupId = crypto.randomUUID();
        const record: BackupRecord = {
          id: backupId,
          path: path.join(scanPath, mockBackup.filename),
          filename: mockBackup.filename,
          size: mockBackup.size,
          created: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
          modified: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          type: mockBackup.type,
          verified: false
        };
        foundBackups.push(record);
        backups.push(record);
      }
    }

    return {
      success: true,
      backups: foundBackups.map(b => ({
        id: b.id,
        path: b.path,
        filename: b.filename,
        size: b.size,
        sizeFormatted: formatBytes(b.size),
        created: b.created,
        modified: b.modified,
        type: b.type
      })),
      totalFound: foundBackups.length,
      totalSize: foundBackups.reduce((acc, b) => acc + b.size, 0),
      totalSizeFormatted: formatBytes(foundBackups.reduce((acc, b) => acc + b.size, 0))
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to scan backups'
    };
  }
});

// Verify integrity - Verify backup integrity using hash check
ipcMain.handle('verify-integrity', async (event, options: {
  backupId: string;
  algorithm?: 'sha256' | 'sha512' | 'md5';
  expectedHash?: string;
}) => {
  try {
    const { backupId, algorithm = 'sha256', expectedHash } = options;

    const backup = backups.find(b => b.id === backupId);
    if (!backup) {
      return { success: false, error: 'Backup not found' };
    }

    // Mock hash calculation
    const calculatedHash = crypto
      .createHash(algorithm)
      .update(`${backup.path}-${backup.size}-${backup.modified}`)
      .digest('hex');

    // Store hash
    backup.hash = calculatedHash;
    backup.verified = true;
    backup.lastVerified = new Date().toISOString();

    const hashMatch = expectedHash ? calculatedHash === expectedHash : true;

    return {
      success: true,
      verification: {
        backupId,
        filename: backup.filename,
        algorithm,
        calculatedHash,
        expectedHash,
        hashMatch,
        verified: hashMatch,
        verifiedAt: backup.lastVerified,
        fileIntact: hashMatch,
        details: {
          size: backup.size,
          sizeFormatted: formatBytes(backup.size),
          type: backup.type,
          created: backup.created
        }
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to verify integrity'
    };
  }
});

// Test restore - Test restore process for a backup
ipcMain.handle('test-restore', async (event, options: {
  backupId: string;
  targetPath?: string;
  dryRun?: boolean;
}) => {
  try {
    const { backupId, targetPath, dryRun = true } = options;

    const backup = backups.find(b => b.id === backupId);
    if (!backup) {
      return { success: false, error: 'Backup not found' };
    }

    // Mock restore test
    const testStartTime = Date.now();

    // Simulate restore process checks
    const checks = [
      { name: 'Archive integrity', status: 'passed', duration: 150 },
      { name: 'File permissions', status: 'passed', duration: 50 },
      { name: 'Disk space check', status: 'passed', duration: 30 },
      { name: 'Dependency check', status: 'passed', duration: 100 },
      { name: 'Data extraction test', status: 'passed', duration: 500 }
    ];

    const totalDuration = checks.reduce((acc, c) => acc + c.duration, 0);
    const allPassed = checks.every(c => c.status === 'passed');

    return {
      success: true,
      restoreTest: {
        backupId,
        filename: backup.filename,
        dryRun,
        targetPath: targetPath || '/tmp/restore-test',
        result: allPassed ? 'passed' : 'failed',
        checks,
        summary: {
          totalChecks: checks.length,
          passed: checks.filter(c => c.status === 'passed').length,
          failed: checks.filter(c => c.status === 'failed').length,
          duration: totalDuration,
          durationFormatted: `${totalDuration}ms`
        },
        recommendation: allPassed
          ? 'Backup is restorable and intact'
          : 'Issues detected - review failed checks',
        testedAt: new Date().toISOString()
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to test restore'
    };
  }
});

// Get backup status - Get summary of backup status
ipcMain.handle('get-backup-status', async () => {
  try {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const verifiedBackups = backups.filter(b => b.verified);
    const recentBackups = backups.filter(b => new Date(b.modified) >= oneDayAgo);
    const weeklyBackups = backups.filter(b => new Date(b.modified) >= oneWeekAgo);

    const totalSize = backups.reduce((acc, b) => acc + b.size, 0);

    // Group by type
    const byType = backups.reduce((acc, b) => {
      acc[b.type] = (acc[b.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      success: true,
      status: {
        totalBackups: backups.length,
        verifiedBackups: verifiedBackups.length,
        unverifiedBackups: backups.length - verifiedBackups.length,
        recentBackups: recentBackups.length,
        weeklyBackups: weeklyBackups.length,
        storage: {
          totalSize,
          totalSizeFormatted: formatBytes(totalSize),
          averageSize: backups.length > 0 ? totalSize / backups.length : 0,
          averageSizeFormatted: formatBytes(backups.length > 0 ? totalSize / backups.length : 0)
        },
        byType,
        scheduledVerifications: schedules.filter(s => s.enabled).length,
        health: {
          score: backups.length > 0
            ? Math.round((verifiedBackups.length / backups.length) * 100)
            : 0,
          status: verifiedBackups.length === backups.length
            ? 'excellent'
            : verifiedBackups.length > backups.length / 2
            ? 'good'
            : 'needs-attention',
          lastCheck: new Date().toISOString()
        }
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get backup status'
    };
  }
});

// Schedule verification - Schedule automated verification
ipcMain.handle('schedule-verification', async (event, options: {
  backupPath: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  startTime?: string;
  enabled?: boolean;
}) => {
  try {
    const { backupPath, frequency, startTime, enabled = true } = options;

    const scheduleId = crypto.randomUUID();

    // Calculate next run time
    const now = new Date();
    let nextRun: Date;

    switch (frequency) {
      case 'daily':
        nextRun = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        break;
      case 'weekly':
        nextRun = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        nextRun = new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());
        break;
    }

    const schedule: VerificationSchedule = {
      id: scheduleId,
      backupPath,
      frequency,
      nextRun: nextRun.toISOString(),
      enabled
    };

    schedules.push(schedule);

    return {
      success: true,
      schedule: {
        id: scheduleId,
        backupPath,
        frequency,
        nextRun: nextRun.toISOString(),
        enabled,
        createdAt: now.toISOString(),
        notification: `Verification scheduled ${frequency} starting ${nextRun.toLocaleDateString()}`
      },
      allSchedules: schedules.map(s => ({
        id: s.id,
        backupPath: s.backupPath,
        frequency: s.frequency,
        nextRun: s.nextRun,
        enabled: s.enabled
      }))
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to schedule verification'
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
