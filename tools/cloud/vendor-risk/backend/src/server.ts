import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3003;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const mockVendors = [
  {
    id: 1,
    name: 'CloudTech Solutions',
    category: 'Cloud Infrastructure',
    contactName: 'Alice Thompson',
    contactEmail: 'alice@cloudtech.com',
    website: 'https://cloudtech.com',
    riskScore: 25,
    riskLevel: 'low',
    status: 'approved',
    contractStart: '2024-01-01',
    contractEnd: '2025-12-31',
    dataAccess: ['PII', 'Financial'],
    certifications: ['SOC 2 Type II', 'ISO 27001'],
    lastAssessment: '2024-09-15',
    nextAssessment: '2025-03-15'
  },
  {
    id: 2,
    name: 'DataSecure Inc',
    category: 'Security Services',
    contactName: 'Bob Martinez',
    contactEmail: 'bob@datasecure.io',
    website: 'https://datasecure.io',
    riskScore: 45,
    riskLevel: 'medium',
    status: 'approved',
    contractStart: '2024-03-01',
    contractEnd: '2025-02-28',
    dataAccess: ['PII'],
    certifications: ['SOC 2 Type I'],
    lastAssessment: '2024-08-01',
    nextAssessment: '2025-02-01'
  },
  {
    id: 3,
    name: 'GlobalPay Systems',
    category: 'Payment Processing',
    contactName: 'Carol White',
    contactEmail: 'carol@globalpay.com',
    website: 'https://globalpay.com',
    riskScore: 72,
    riskLevel: 'high',
    status: 'under_review',
    contractStart: '2024-06-01',
    contractEnd: '2025-05-31',
    dataAccess: ['PII', 'Financial', 'Payment Card'],
    certifications: ['PCI DSS', 'SOC 2 Type II'],
    lastAssessment: '2024-06-01',
    nextAssessment: '2024-12-01'
  },
  {
    id: 4,
    name: 'QuickAnalytics',
    category: 'Analytics',
    contactName: 'David Lee',
    contactEmail: 'david@quickanalytics.com',
    website: 'https://quickanalytics.com',
    riskScore: 58,
    riskLevel: 'medium',
    status: 'pending',
    contractStart: null,
    contractEnd: null,
    dataAccess: ['Usage Data', 'PII'],
    certifications: [],
    lastAssessment: null,
    nextAssessment: null
  }
];

const mockAssessments = [
  {
    id: 1,
    vendorId: 1,
    vendorName: 'CloudTech Solutions',
    type: 'Annual Review',
    status: 'completed',
    assessor: 'Security Team',
    startDate: '2024-09-01',
    completedDate: '2024-09-15',
    overallScore: 85,
    findings: {
      critical: 0,
      high: 1,
      medium: 3,
      low: 5
    },
    recommendations: [
      'Implement additional logging for data access',
      'Update incident response procedures'
    ]
  },
  {
    id: 2,
    vendorId: 2,
    vendorName: 'DataSecure Inc',
    type: 'Initial Assessment',
    status: 'completed',
    assessor: 'Compliance Team',
    startDate: '2024-07-15',
    completedDate: '2024-08-01',
    overallScore: 72,
    findings: {
      critical: 0,
      high: 2,
      medium: 4,
      low: 3
    },
    recommendations: [
      'Obtain SOC 2 Type II certification',
      'Implement data encryption at rest',
      'Enhance access control mechanisms'
    ]
  },
  {
    id: 3,
    vendorId: 3,
    vendorName: 'GlobalPay Systems',
    type: 'Quarterly Review',
    status: 'in_progress',
    assessor: 'Security Team',
    startDate: '2024-11-01',
    completedDate: null,
    overallScore: null,
    findings: {
      critical: 1,
      high: 3,
      medium: 2,
      low: 0
    },
    recommendations: []
  }
];

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'vendor-risk' });
});

// API routes

// GET /api/vendors - List vendors
app.get('/api/vendors', (req: Request, res: Response) => {
  const { status, riskLevel, category } = req.query;

  let filteredVendors = [...mockVendors];

  if (status) {
    filteredVendors = filteredVendors.filter(v => v.status === status);
  }
  if (riskLevel) {
    filteredVendors = filteredVendors.filter(v => v.riskLevel === riskLevel);
  }
  if (category) {
    filteredVendors = filteredVendors.filter(v => v.category === category);
  }

  res.json({
    vendors: filteredVendors,
    total: filteredVendors.length,
    summary: {
      total: mockVendors.length,
      approved: mockVendors.filter(v => v.status === 'approved').length,
      pending: mockVendors.filter(v => v.status === 'pending').length,
      underReview: mockVendors.filter(v => v.status === 'under_review').length,
      byRiskLevel: {
        low: mockVendors.filter(v => v.riskLevel === 'low').length,
        medium: mockVendors.filter(v => v.riskLevel === 'medium').length,
        high: mockVendors.filter(v => v.riskLevel === 'high').length
      }
    }
  });
});

// POST /api/vendors - Add vendor
app.post('/api/vendors', (req: Request, res: Response) => {
  const { name, category, contactName, contactEmail, website, dataAccess } = req.body;

  const newVendor = {
    id: mockVendors.length + 1,
    name,
    category,
    contactName,
    contactEmail,
    website,
    riskScore: 50,
    riskLevel: 'medium' as const,
    status: 'pending' as const,
    contractStart: null,
    contractEnd: null,
    dataAccess: dataAccess || [],
    certifications: [],
    lastAssessment: null,
    nextAssessment: null
  };

  mockVendors.push(newVendor);

  res.status(201).json({
    message: 'Vendor added successfully',
    vendor: newVendor
  });
});

// GET /api/vendors/:id - Get vendor details
app.get('/api/vendors/:id', (req: Request, res: Response) => {
  const vendorId = parseInt(req.params.id);
  const vendor = mockVendors.find(v => v.id === vendorId);

  if (!vendor) {
    return res.status(404).json({ error: 'Vendor not found' });
  }

  const vendorAssessments = mockAssessments.filter(a => a.vendorId === vendorId);

  res.json({
    vendor,
    assessments: vendorAssessments,
    riskFactors: [
      { factor: 'Data Access Scope', score: vendor.dataAccess.length * 15, weight: 0.3 },
      { factor: 'Certification Coverage', score: vendor.certifications.length > 0 ? 20 : 60, weight: 0.25 },
      { factor: 'Contract Status', score: vendor.status === 'approved' ? 10 : 40, weight: 0.2 },
      { factor: 'Assessment Recency', score: vendor.lastAssessment ? 15 : 50, weight: 0.25 }
    ]
  });
});

// GET /api/assessments - List assessments
app.get('/api/assessments', (req: Request, res: Response) => {
  const { status, vendorId } = req.query;

  let filteredAssessments = [...mockAssessments];

  if (status) {
    filteredAssessments = filteredAssessments.filter(a => a.status === status);
  }
  if (vendorId) {
    filteredAssessments = filteredAssessments.filter(a => a.vendorId === parseInt(vendorId as string));
  }

  res.json({
    assessments: filteredAssessments,
    total: filteredAssessments.length,
    summary: {
      completed: mockAssessments.filter(a => a.status === 'completed').length,
      inProgress: mockAssessments.filter(a => a.status === 'in_progress').length,
      scheduled: mockAssessments.filter(a => a.status === 'scheduled').length
    }
  });
});

// POST /api/assessments - Create assessment
app.post('/api/assessments', (req: Request, res: Response) => {
  const { vendorId, type, assessor } = req.body;

  const vendor = mockVendors.find(v => v.id === vendorId);

  if (!vendor) {
    return res.status(404).json({ error: 'Vendor not found' });
  }

  const newAssessment = {
    id: mockAssessments.length + 1,
    vendorId,
    vendorName: vendor.name,
    type: type || 'Standard Assessment',
    status: 'in_progress' as const,
    assessor: assessor || 'Security Team',
    startDate: new Date().toISOString().split('T')[0],
    completedDate: null,
    overallScore: null,
    findings: {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0
    },
    recommendations: []
  };

  mockAssessments.push(newAssessment);

  res.status(201).json({
    message: 'Assessment created successfully',
    assessment: newAssessment
  });
});

// Start server
app.listen(port, () => {
  console.log(`Vendor Risk backend running on port ${port}`);
});
