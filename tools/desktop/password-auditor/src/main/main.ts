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
    mainWindow.loadURL('http://localhost:5175');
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

// IPC handlers for password-auditor

// Scan browser password stores
ipcMain.handle('scan-browsers', async () => {
  console.log('Scanning browser password stores...');

  // Mock response for browser scan
  return {
    success: true,
    browsers: [
      {
        name: 'Chrome',
        profilePath: '~/.config/google-chrome/Default',
        passwordCount: 127,
        lastModified: new Date().toISOString(),
        encrypted: true,
      },
      {
        name: 'Firefox',
        profilePath: '~/.mozilla/firefox/default',
        passwordCount: 89,
        lastModified: new Date().toISOString(),
        encrypted: true,
      },
      {
        name: 'Edge',
        profilePath: '~/.config/microsoft-edge/Default',
        passwordCount: 45,
        lastModified: new Date().toISOString(),
        encrypted: true,
      },
    ],
    totalPasswords: 261,
    scanDate: new Date().toISOString(),
  };
});

// Check password strength
ipcMain.handle('check-password-strength', async (event, password: string) => {
  console.log('Analyzing password strength...');

  // Mock password strength analysis
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const length = password.length;

  let score = 0;
  if (hasLowercase) score += 1;
  if (hasUppercase) score += 1;
  if (hasNumbers) score += 1;
  if (hasSpecial) score += 2;
  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;

  const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  const strengthIndex = Math.min(Math.floor(score / 1.5), strengthLevels.length - 1);

  return {
    success: true,
    analysis: {
      score: score,
      maxScore: 8,
      strength: strengthLevels[strengthIndex],
      length: length,
      criteria: {
        hasLowercase,
        hasUppercase,
        hasNumbers,
        hasSpecial,
        minLength: length >= 8,
        recommendedLength: length >= 12,
      },
      recommendations: [
        ...(length < 12 ? ['Use at least 12 characters'] : []),
        ...(!hasUppercase ? ['Add uppercase letters'] : []),
        ...(!hasNumbers ? ['Add numbers'] : []),
        ...(!hasSpecial ? ['Add special characters'] : []),
      ],
      estimatedCrackTime: score >= 6 ? 'centuries' : score >= 4 ? 'years' : score >= 2 ? 'days' : 'minutes',
    },
  };
});

// Find duplicate passwords
ipcMain.handle('find-duplicates', async () => {
  console.log('Finding duplicate passwords...');

  // Mock response for duplicate detection
  return {
    success: true,
    duplicates: [
      {
        passwordHash: 'hash_abc123',
        occurrences: 5,
        sites: ['facebook.com', 'twitter.com', 'instagram.com', 'linkedin.com', 'reddit.com'],
        risk: 'High',
        recommendation: 'Use unique passwords for each site',
      },
      {
        passwordHash: 'hash_def456',
        occurrences: 3,
        sites: ['amazon.com', 'ebay.com', 'walmart.com'],
        risk: 'Medium',
        recommendation: 'Shopping sites should have unique passwords',
      },
      {
        passwordHash: 'hash_ghi789',
        occurrences: 2,
        sites: ['bank1.com', 'bank2.com'],
        risk: 'Critical',
        recommendation: 'Financial accounts must have unique, strong passwords',
      },
    ],
    totalDuplicateGroups: 3,
    totalAffectedAccounts: 10,
    scanDate: new Date().toISOString(),
  };
});

// Check against breach databases
ipcMain.handle('find-compromised', async () => {
  console.log('Checking against breach databases...');

  // Mock response for compromised password check
  return {
    success: true,
    compromised: [
      {
        site: 'example.com',
        username: 'user@email.com',
        breachDate: '2023-06-15',
        breachName: 'Example Data Breach',
        dataExposed: ['email', 'password', 'name'],
        severity: 'High',
      },
      {
        site: 'oldsite.com',
        username: 'myuser',
        breachDate: '2022-01-20',
        breachName: 'OldSite Security Incident',
        dataExposed: ['email', 'password'],
        severity: 'Medium',
      },
      {
        site: 'forum.net',
        username: 'forumuser',
        breachDate: '2021-11-08',
        breachName: 'Forum Database Leak',
        dataExposed: ['username', 'password', 'ip_address'],
        severity: 'Medium',
      },
    ],
    totalCompromised: 3,
    checkedAgainst: 'HaveIBeenPwned API',
    lastUpdated: new Date().toISOString(),
    recommendations: [
      'Change passwords immediately for all compromised accounts',
      'Enable two-factor authentication where available',
      'Use a password manager to generate unique passwords',
    ],
  };
});

// Generate audit report
ipcMain.handle('generate-report', async () => {
  console.log('Generating audit report...');

  // Mock comprehensive audit report
  return {
    success: true,
    report: {
      id: `audit-${Date.now()}`,
      generatedAt: new Date().toISOString(),
      summary: {
        totalPasswords: 261,
        uniquePasswords: 198,
        duplicateGroups: 3,
        compromisedAccounts: 3,
        weakPasswords: 45,
        strongPasswords: 156,
        averageStrength: 'Good',
      },
      riskAssessment: {
        overallRisk: 'Medium',
        criticalIssues: 1,
        highRiskIssues: 5,
        mediumRiskIssues: 12,
        lowRiskIssues: 23,
      },
      compliance: {
        meetsMinLength: true,
        meetsComplexity: false,
        meetsUniqueness: false,
        meetsRotationPolicy: true,
        overallCompliance: 'Partial',
      },
      recommendations: [
        {
          priority: 'Critical',
          action: 'Change passwords for financial accounts immediately',
          affected: 2,
        },
        {
          priority: 'High',
          action: 'Eliminate duplicate passwords across sites',
          affected: 10,
        },
        {
          priority: 'Medium',
          action: 'Strengthen weak passwords',
          affected: 45,
        },
        {
          priority: 'Low',
          action: 'Enable 2FA on remaining accounts',
          affected: 89,
        },
      ],
      browsers: ['Chrome', 'Firefox', 'Edge'],
      scanDuration: '12.5 seconds',
    },
  };
});

// Export report to file
ipcMain.handle('export-report', async (event, options: { format: string; path: string }) => {
  console.log(`Exporting report to ${options.path} as ${options.format}...`);

  // Mock export operation
  const exportPath = options.path || `/tmp/password-audit-${Date.now()}.${options.format}`;

  return {
    success: true,
    export: {
      path: exportPath,
      format: options.format,
      size: '245 KB',
      exportedAt: new Date().toISOString(),
      includes: [
        'Executive Summary',
        'Risk Assessment',
        'Duplicate Analysis',
        'Compromised Accounts',
        'Strength Analysis',
        'Recommendations',
      ],
    },
    message: `Report exported successfully to ${exportPath}`,
  };
});
