import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3004;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const mockScans = [
  {
    id: 1,
    name: 'Production AWS Scan',
    cloudProvider: 'AWS',
    accountId: '123456789012',
    region: 'us-east-1',
    status: 'completed',
    startedAt: '2024-11-15T10:00:00Z',
    completedAt: '2024-11-15T10:45:00Z',
    duration: 2700,
    resourcesScanned: 156,
    findingsCount: {
      critical: 2,
      high: 8,
      medium: 15,
      low: 23,
      informational: 12
    },
    complianceScore: 78
  },
  {
    id: 2,
    name: 'Development GCP Scan',
    cloudProvider: 'GCP',
    accountId: 'dev-project-12345',
    region: 'us-central1',
    status: 'completed',
    startedAt: '2024-11-14T14:00:00Z',
    completedAt: '2024-11-14T14:30:00Z',
    duration: 1800,
    resourcesScanned: 89,
    findingsCount: {
      critical: 0,
      high: 3,
      medium: 7,
      low: 12,
      informational: 8
    },
    complianceScore: 91
  },
  {
    id: 3,
    name: 'Staging Azure Scan',
    cloudProvider: 'Azure',
    accountId: 'staging-subscription-id',
    region: 'eastus',
    status: 'in_progress',
    startedAt: '2024-11-19T09:00:00Z',
    completedAt: null,
    duration: null,
    resourcesScanned: 45,
    findingsCount: {
      critical: 1,
      high: 2,
      medium: 5,
      low: 8,
      informational: 3
    },
    complianceScore: null
  },
  {
    id: 4,
    name: 'Full Infrastructure Scan',
    cloudProvider: 'Multi-Cloud',
    accountId: 'all-accounts',
    region: 'global',
    status: 'scheduled',
    startedAt: null,
    completedAt: null,
    duration: null,
    resourcesScanned: 0,
    findingsCount: {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      informational: 0
    },
    complianceScore: null,
    scheduledFor: '2024-11-20T02:00:00Z'
  }
];

const mockFindings = [
  {
    id: 1,
    scanId: 1,
    severity: 'critical',
    title: 'S3 Bucket Public Access Enabled',
    description: 'S3 bucket "prod-data-exports" has public access enabled, potentially exposing sensitive data.',
    resource: 'arn:aws:s3:::prod-data-exports',
    resourceType: 'AWS::S3::Bucket',
    region: 'us-east-1',
    recommendation: 'Disable public access on the S3 bucket and review bucket policies.',
    compliance: ['CIS AWS 1.4', 'SOC 2', 'PCI DSS'],
    status: 'open',
    firstDetected: '2024-11-15T10:15:00Z',
    lastSeen: '2024-11-15T10:45:00Z'
  },
  {
    id: 2,
    scanId: 1,
    severity: 'critical',
    title: 'Root Account MFA Not Enabled',
    description: 'The AWS root account does not have multi-factor authentication enabled.',
    resource: 'arn:aws:iam::123456789012:root',
    resourceType: 'AWS::IAM::User',
    region: 'global',
    recommendation: 'Enable MFA on the root account immediately using a hardware token or virtual MFA device.',
    compliance: ['CIS AWS 1.5', 'SOC 2', 'NIST 800-53'],
    status: 'open',
    firstDetected: '2024-11-10T08:00:00Z',
    lastSeen: '2024-11-15T10:45:00Z'
  },
  {
    id: 3,
    scanId: 1,
    severity: 'high',
    title: 'Security Group Allows Unrestricted SSH',
    description: 'Security group "sg-web-servers" allows SSH (port 22) from 0.0.0.0/0.',
    resource: 'arn:aws:ec2:us-east-1:123456789012:security-group/sg-0123456789abcdef0',
    resourceType: 'AWS::EC2::SecurityGroup',
    region: 'us-east-1',
    recommendation: 'Restrict SSH access to known IP ranges or use AWS Systems Manager Session Manager.',
    compliance: ['CIS AWS 4.1', 'PCI DSS'],
    status: 'in_progress',
    firstDetected: '2024-11-01T12:00:00Z',
    lastSeen: '2024-11-15T10:45:00Z',
    assignedTo: 'security-team@company.com'
  },
  {
    id: 4,
    scanId: 1,
    severity: 'high',
    title: 'EBS Volume Not Encrypted',
    description: 'EBS volume "vol-0123456789abcdef0" is not encrypted at rest.',
    resource: 'arn:aws:ec2:us-east-1:123456789012:volume/vol-0123456789abcdef0',
    resourceType: 'AWS::EC2::Volume',
    region: 'us-east-1',
    recommendation: 'Create an encrypted copy of the volume and migrate data.',
    compliance: ['CIS AWS 2.2.1', 'SOC 2', 'HIPAA'],
    status: 'open',
    firstDetected: '2024-11-15T10:20:00Z',
    lastSeen: '2024-11-15T10:45:00Z'
  },
  {
    id: 5,
    scanId: 2,
    severity: 'high',
    title: 'Cloud SQL Instance Publicly Accessible',
    description: 'Cloud SQL instance "dev-database" is configured with a public IP address.',
    resource: 'projects/dev-project-12345/instances/dev-database',
    resourceType: 'Google::CloudSQL::Instance',
    region: 'us-central1',
    recommendation: 'Configure the instance to use private IP only and set up Cloud SQL Proxy for access.',
    compliance: ['CIS GCP 6.1', 'SOC 2'],
    status: 'resolved',
    firstDetected: '2024-11-10T09:00:00Z',
    lastSeen: '2024-11-14T14:30:00Z',
    resolvedAt: '2024-11-16T11:00:00Z'
  },
  {
    id: 6,
    scanId: 1,
    severity: 'medium',
    title: 'CloudTrail Not Enabled in All Regions',
    description: 'CloudTrail is not enabled in all AWS regions, potentially missing audit events.',
    resource: 'arn:aws:cloudtrail:us-east-1:123456789012:trail/main-trail',
    resourceType: 'AWS::CloudTrail::Trail',
    region: 'us-east-1',
    recommendation: 'Enable CloudTrail with multi-region logging.',
    compliance: ['CIS AWS 2.1', 'SOC 2', 'PCI DSS'],
    status: 'open',
    firstDetected: '2024-11-15T10:30:00Z',
    lastSeen: '2024-11-15T10:45:00Z'
  },
  {
    id: 7,
    scanId: 3,
    severity: 'critical',
    title: 'Storage Account Allows Public Blob Access',
    description: 'Azure Storage Account "stagingdata" allows anonymous public read access to blobs.',
    resource: '/subscriptions/staging-subscription-id/resourceGroups/staging-rg/providers/Microsoft.Storage/storageAccounts/stagingdata',
    resourceType: 'Microsoft.Storage/storageAccounts',
    region: 'eastus',
    recommendation: 'Disable public blob access and use SAS tokens or Azure AD authentication.',
    compliance: ['CIS Azure 3.1', 'SOC 2'],
    status: 'open',
    firstDetected: '2024-11-19T09:15:00Z',
    lastSeen: '2024-11-19T09:15:00Z'
  }
];

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'cloud-scanner' });
});

// API routes

// GET /api/scans - List scans
app.get('/api/scans', (req: Request, res: Response) => {
  const { status, cloudProvider } = req.query;

  let filteredScans = [...mockScans];

  if (status) {
    filteredScans = filteredScans.filter(s => s.status === status);
  }
  if (cloudProvider) {
    filteredScans = filteredScans.filter(s => s.cloudProvider === cloudProvider);
  }

  res.json({
    scans: filteredScans,
    total: filteredScans.length,
    summary: {
      completed: mockScans.filter(s => s.status === 'completed').length,
      inProgress: mockScans.filter(s => s.status === 'in_progress').length,
      scheduled: mockScans.filter(s => s.status === 'scheduled').length,
      failed: mockScans.filter(s => s.status === 'failed').length,
      totalFindings: {
        critical: mockScans.reduce((sum, s) => sum + s.findingsCount.critical, 0),
        high: mockScans.reduce((sum, s) => sum + s.findingsCount.high, 0),
        medium: mockScans.reduce((sum, s) => sum + s.findingsCount.medium, 0),
        low: mockScans.reduce((sum, s) => sum + s.findingsCount.low, 0)
      }
    }
  });
});

// POST /api/scans - Start new scan
app.post('/api/scans', (req: Request, res: Response) => {
  const { name, cloudProvider, accountId, region, scheduled } = req.body;

  const newScan = {
    id: mockScans.length + 1,
    name: name || `${cloudProvider} Scan - ${new Date().toISOString().split('T')[0]}`,
    cloudProvider,
    accountId,
    region: region || 'us-east-1',
    status: scheduled ? 'scheduled' as const : 'in_progress' as const,
    startedAt: scheduled ? null : new Date().toISOString(),
    completedAt: null,
    duration: null,
    resourcesScanned: 0,
    findingsCount: {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      informational: 0
    },
    complianceScore: null,
    scheduledFor: scheduled || undefined
  };

  mockScans.push(newScan);

  res.status(201).json({
    message: scheduled ? 'Scan scheduled successfully' : 'Scan started successfully',
    scan: newScan
  });
});

// GET /api/scans/:id - Get scan results
app.get('/api/scans/:id', (req: Request, res: Response) => {
  const scanId = parseInt(req.params.id);
  const scan = mockScans.find(s => s.id === scanId);

  if (!scan) {
    return res.status(404).json({ error: 'Scan not found' });
  }

  const scanFindings = mockFindings.filter(f => f.scanId === scanId);

  res.json({
    scan,
    findings: scanFindings,
    resourceBreakdown: [
      { type: 'EC2 Instances', count: 45, findings: 12 },
      { type: 'S3 Buckets', count: 23, findings: 8 },
      { type: 'IAM Roles', count: 34, findings: 5 },
      { type: 'Security Groups', count: 28, findings: 15 },
      { type: 'RDS Instances', count: 12, findings: 3 },
      { type: 'Lambda Functions', count: 14, findings: 2 }
    ],
    complianceBreakdown: [
      { framework: 'CIS AWS 1.4', passed: 45, failed: 8, notApplicable: 12 },
      { framework: 'SOC 2', passed: 38, failed: 5, notApplicable: 22 },
      { framework: 'PCI DSS', passed: 52, failed: 3, notApplicable: 10 },
      { framework: 'HIPAA', passed: 28, failed: 2, notApplicable: 35 }
    ]
  });
});

// GET /api/findings - List findings
app.get('/api/findings', (req: Request, res: Response) => {
  const { severity, status, scanId, resourceType } = req.query;

  let filteredFindings = [...mockFindings];

  if (severity) {
    filteredFindings = filteredFindings.filter(f => f.severity === severity);
  }
  if (status) {
    filteredFindings = filteredFindings.filter(f => f.status === status);
  }
  if (scanId) {
    filteredFindings = filteredFindings.filter(f => f.scanId === parseInt(scanId as string));
  }
  if (resourceType) {
    filteredFindings = filteredFindings.filter(f => f.resourceType === resourceType);
  }

  res.json({
    findings: filteredFindings,
    total: filteredFindings.length,
    summary: {
      bySeverity: {
        critical: mockFindings.filter(f => f.severity === 'critical').length,
        high: mockFindings.filter(f => f.severity === 'high').length,
        medium: mockFindings.filter(f => f.severity === 'medium').length,
        low: mockFindings.filter(f => f.severity === 'low').length,
        informational: mockFindings.filter(f => f.severity === 'informational').length
      },
      byStatus: {
        open: mockFindings.filter(f => f.status === 'open').length,
        inProgress: mockFindings.filter(f => f.status === 'in_progress').length,
        resolved: mockFindings.filter(f => f.status === 'resolved').length,
        suppressed: mockFindings.filter(f => f.status === 'suppressed').length
      }
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`Cloud Scanner backend running on port ${port}`);
});
