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
const changes = [
  {
    id: 1,
    title: 'Database Schema Update',
    description: 'Add new columns to user table for MFA support',
    type: 'database',
    priority: 'high',
    status: 'approved',
    requestedBy: 'john.doe@company.com',
    requestedAt: '2025-11-15T10:30:00Z',
    approvedBy: 'jane.smith@company.com',
    approvedAt: '2025-11-16T14:00:00Z',
    implementedAt: null,
    rollbackPlan: 'Restore from backup snapshot db-backup-20251115'
  },
  {
    id: 2,
    title: 'Firewall Rule Modification',
    description: 'Open port 8443 for new API gateway',
    type: 'network',
    priority: 'medium',
    status: 'pending',
    requestedBy: 'mike.wilson@company.com',
    requestedAt: '2025-11-18T09:00:00Z',
    approvedBy: null,
    approvedAt: null,
    implementedAt: null,
    rollbackPlan: 'Remove firewall rule and restart network service'
  },
  {
    id: 3,
    title: 'SSL Certificate Renewal',
    description: 'Renew wildcard SSL certificate for *.company.com',
    type: 'security',
    priority: 'critical',
    status: 'implemented',
    requestedBy: 'sarah.jones@company.com',
    requestedAt: '2025-11-10T08:00:00Z',
    approvedBy: 'admin@company.com',
    approvedAt: '2025-11-10T09:30:00Z',
    implementedAt: '2025-11-11T06:00:00Z',
    rollbackPlan: 'Restore previous certificate from vault'
  }
];

let nextId = 4;

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'change-log' });
});

// List all changes
app.get('/api/changes', (req: Request, res: Response) => {
  const { status, type, priority } = req.query;

  let filteredChanges = [...changes];

  if (status) {
    filteredChanges = filteredChanges.filter(c => c.status === status);
  }
  if (type) {
    filteredChanges = filteredChanges.filter(c => c.type === type);
  }
  if (priority) {
    filteredChanges = filteredChanges.filter(c => c.priority === priority);
  }

  res.json({
    changes: filteredChanges,
    total: filteredChanges.length
  });
});

// Submit change request
app.post('/api/changes', (req: Request, res: Response) => {
  const { title, description, type, priority, requestedBy, rollbackPlan } = req.body;

  if (!title || !description || !type || !requestedBy) {
    return res.status(400).json({ error: 'Missing required fields: title, description, type, requestedBy' });
  }

  const newChange = {
    id: nextId++,
    title,
    description,
    type,
    priority: priority || 'medium',
    status: 'pending',
    requestedBy,
    requestedAt: new Date().toISOString(),
    approvedBy: null,
    approvedAt: null,
    implementedAt: null,
    rollbackPlan: rollbackPlan || 'No rollback plan specified'
  };

  changes.push(newChange);

  res.status(201).json({
    message: 'Change request submitted successfully',
    change: newChange
  });
});

// Get change details
app.get('/api/changes/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const change = changes.find(c => c.id === id);

  if (!change) {
    return res.status(404).json({ error: 'Change request not found' });
  }

  res.json({ change });
});

// Approve change
app.put('/api/changes/:id/approve', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { approvedBy } = req.body;

  const change = changes.find(c => c.id === id);

  if (!change) {
    return res.status(404).json({ error: 'Change request not found' });
  }

  if (change.status !== 'pending') {
    return res.status(400).json({ error: `Cannot approve change with status: ${change.status}` });
  }

  if (!approvedBy) {
    return res.status(400).json({ error: 'approvedBy is required' });
  }

  change.status = 'approved';
  change.approvedBy = approvedBy;
  change.approvedAt = new Date().toISOString();

  res.json({
    message: 'Change request approved successfully',
    change
  });
});

// Mark change as implemented
app.put('/api/changes/:id/implement', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const change = changes.find(c => c.id === id);

  if (!change) {
    return res.status(404).json({ error: 'Change request not found' });
  }

  if (change.status !== 'approved') {
    return res.status(400).json({ error: `Cannot implement change with status: ${change.status}. Must be approved first.` });
  }

  change.status = 'implemented';
  change.implementedAt = new Date().toISOString();

  res.json({
    message: 'Change marked as implemented successfully',
    change
  });
});

// Start server
app.listen(port, () => {
  console.log(`ChangeLog backend running on port ${port}`);
});
