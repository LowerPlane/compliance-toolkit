import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3002;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const mockReviews = [
  {
    id: 1,
    userId: 'user-001',
    userName: 'John Smith',
    email: 'john.smith@company.com',
    department: 'Engineering',
    accessType: 'AWS Admin',
    resource: 'Production AWS Account',
    status: 'pending',
    reviewerName: 'Sarah Johnson',
    reviewerId: 'reviewer-001',
    quarterYear: 'Q4-2024',
    createdAt: '2024-10-01T00:00:00Z',
    lastActivity: '2024-11-15T14:30:00Z'
  },
  {
    id: 2,
    userId: 'user-002',
    userName: 'Emily Davis',
    email: 'emily.davis@company.com',
    department: 'Finance',
    accessType: 'Database Read',
    resource: 'Financial Database',
    status: 'approved',
    reviewerName: 'Michael Brown',
    reviewerId: 'reviewer-002',
    quarterYear: 'Q4-2024',
    createdAt: '2024-10-01T00:00:00Z',
    approvedAt: '2024-10-15T09:00:00Z',
    lastActivity: '2024-11-18T16:45:00Z'
  },
  {
    id: 3,
    userId: 'user-003',
    userName: 'Robert Wilson',
    email: 'robert.wilson@company.com',
    department: 'Marketing',
    accessType: 'S3 Bucket Access',
    resource: 'Marketing Assets Bucket',
    status: 'revoked',
    reviewerName: 'Sarah Johnson',
    reviewerId: 'reviewer-001',
    quarterYear: 'Q4-2024',
    createdAt: '2024-10-01T00:00:00Z',
    revokedAt: '2024-10-20T11:30:00Z',
    revokeReason: 'Employee transferred to different department',
    lastActivity: '2024-09-01T08:00:00Z'
  },
  {
    id: 4,
    userId: 'user-004',
    userName: 'Lisa Anderson',
    email: 'lisa.anderson@company.com',
    department: 'DevOps',
    accessType: 'Kubernetes Admin',
    resource: 'Production Cluster',
    status: 'pending',
    reviewerName: 'Michael Brown',
    reviewerId: 'reviewer-002',
    quarterYear: 'Q4-2024',
    createdAt: '2024-10-01T00:00:00Z',
    lastActivity: '2024-11-19T10:00:00Z'
  }
];

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'access-review' });
});

// API routes

// GET /api/reviews - List access reviews
app.get('/api/reviews', (req: Request, res: Response) => {
  const { status, department, quarter } = req.query;

  let filteredReviews = [...mockReviews];

  if (status) {
    filteredReviews = filteredReviews.filter(r => r.status === status);
  }
  if (department) {
    filteredReviews = filteredReviews.filter(r => r.department === department);
  }
  if (quarter) {
    filteredReviews = filteredReviews.filter(r => r.quarterYear === quarter);
  }

  res.json({
    reviews: filteredReviews,
    total: filteredReviews.length,
    summary: {
      pending: mockReviews.filter(r => r.status === 'pending').length,
      approved: mockReviews.filter(r => r.status === 'approved').length,
      revoked: mockReviews.filter(r => r.status === 'revoked').length
    }
  });
});

// POST /api/reviews - Create review
app.post('/api/reviews', (req: Request, res: Response) => {
  const { userId, userName, email, department, accessType, resource, reviewerId, reviewerName } = req.body;

  const newReview = {
    id: mockReviews.length + 1,
    userId,
    userName,
    email,
    department,
    accessType,
    resource,
    status: 'pending',
    reviewerName,
    reviewerId,
    quarterYear: 'Q4-2024',
    createdAt: new Date().toISOString(),
    lastActivity: new Date().toISOString()
  };

  mockReviews.push(newReview);

  res.status(201).json({
    message: 'Access review created successfully',
    review: newReview
  });
});

// GET /api/reviews/:id - Get review details
app.get('/api/reviews/:id', (req: Request, res: Response) => {
  const reviewId = parseInt(req.params.id);
  const review = mockReviews.find(r => r.id === reviewId);

  if (!review) {
    return res.status(404).json({ error: 'Review not found' });
  }

  res.json({
    review,
    auditLog: [
      { action: 'created', timestamp: review.createdAt, actor: 'System' },
      { action: 'assigned', timestamp: review.createdAt, actor: 'System', details: `Assigned to ${review.reviewerName}` }
    ]
  });
});

// PUT /api/reviews/:id/approve - Approve access
app.put('/api/reviews/:id/approve', (req: Request, res: Response) => {
  const reviewId = parseInt(req.params.id);
  const { notes, approvedBy } = req.body;
  const reviewIndex = mockReviews.findIndex(r => r.id === reviewId);

  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }

  const review = mockReviews[reviewIndex];

  if (review.status !== 'pending') {
    return res.status(400).json({ error: 'Review is not in pending status' });
  }

  mockReviews[reviewIndex] = {
    ...review,
    status: 'approved',
    approvedAt: new Date().toISOString(),
    approvalNotes: notes,
    approvedBy: approvedBy || review.reviewerName
  };

  res.json({
    message: 'Access approved successfully',
    review: mockReviews[reviewIndex]
  });
});

// PUT /api/reviews/:id/revoke - Revoke access
app.put('/api/reviews/:id/revoke', (req: Request, res: Response) => {
  const reviewId = parseInt(req.params.id);
  const { reason, revokedBy } = req.body;
  const reviewIndex = mockReviews.findIndex(r => r.id === reviewId);

  if (reviewIndex === -1) {
    return res.status(404).json({ error: 'Review not found' });
  }

  const review = mockReviews[reviewIndex];

  mockReviews[reviewIndex] = {
    ...review,
    status: 'revoked',
    revokedAt: new Date().toISOString(),
    revokeReason: reason || 'Access revoked during quarterly review',
    revokedBy: revokedBy || review.reviewerName
  };

  res.json({
    message: 'Access revoked successfully',
    review: mockReviews[reviewIndex]
  });
});

// Start server
app.listen(port, () => {
  console.log(`Access Review backend running on port ${port}`);
});
