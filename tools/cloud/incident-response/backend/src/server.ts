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
const incidents = [
  {
    id: 1,
    title: 'Unauthorized Access Attempt',
    description: 'Multiple failed login attempts detected from IP 192.168.1.100',
    severity: 'high',
    status: 'investigating',
    category: 'unauthorized-access',
    reportedBy: 'security-monitoring@company.com',
    reportedAt: '2025-11-18T14:30:00Z',
    assignedTo: 'soc-team@company.com',
    affectedSystems: ['auth-server-01', 'ldap-server'],
    timeline: [
      {
        id: 1,
        timestamp: '2025-11-18T14:30:00Z',
        event: 'Incident reported by automated monitoring',
        author: 'system'
      },
      {
        id: 2,
        timestamp: '2025-11-18T14:35:00Z',
        event: 'Incident assigned to SOC team',
        author: 'incident-manager@company.com'
      },
      {
        id: 3,
        timestamp: '2025-11-18T14:45:00Z',
        event: 'Initial investigation started, reviewing access logs',
        author: 'analyst@company.com'
      }
    ]
  },
  {
    id: 2,
    title: 'Malware Detection on Workstation',
    description: 'Antivirus detected trojan on workstation WS-DEV-042',
    severity: 'critical',
    status: 'contained',
    category: 'malware',
    reportedBy: 'endpoint-protection@company.com',
    reportedAt: '2025-11-17T09:15:00Z',
    assignedTo: 'malware-response@company.com',
    affectedSystems: ['WS-DEV-042'],
    timeline: [
      {
        id: 1,
        timestamp: '2025-11-17T09:15:00Z',
        event: 'Malware detected and quarantined by endpoint protection',
        author: 'system'
      },
      {
        id: 2,
        timestamp: '2025-11-17T09:20:00Z',
        event: 'Workstation isolated from network',
        author: 'network-admin@company.com'
      },
      {
        id: 3,
        timestamp: '2025-11-17T10:00:00Z',
        event: 'Forensic image captured for analysis',
        author: 'forensics@company.com'
      }
    ]
  },
  {
    id: 3,
    title: 'Data Exfiltration Alert',
    description: 'Unusual data transfer to external IP detected',
    severity: 'critical',
    status: 'resolved',
    category: 'data-breach',
    reportedBy: 'dlp-system@company.com',
    reportedAt: '2025-11-15T16:00:00Z',
    assignedTo: 'data-security@company.com',
    affectedSystems: ['file-server-03'],
    timeline: [
      {
        id: 1,
        timestamp: '2025-11-15T16:00:00Z',
        event: 'Alert triggered by DLP system',
        author: 'system'
      },
      {
        id: 2,
        timestamp: '2025-11-15T16:10:00Z',
        event: 'Transfer blocked and connection terminated',
        author: 'firewall-admin@company.com'
      },
      {
        id: 3,
        timestamp: '2025-11-15T17:30:00Z',
        event: 'Root cause identified: compromised service account',
        author: 'analyst@company.com'
      },
      {
        id: 4,
        timestamp: '2025-11-15T18:00:00Z',
        event: 'Service account disabled and credentials rotated',
        author: 'identity-admin@company.com'
      },
      {
        id: 5,
        timestamp: '2025-11-16T10:00:00Z',
        event: 'Incident closed after full remediation',
        author: 'incident-manager@company.com'
      }
    ]
  }
];

let nextIncidentId = 4;
let nextTimelineId = 100;

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'incident-response' });
});

// List all incidents
app.get('/api/incidents', (req: Request, res: Response) => {
  const { status, severity, category } = req.query;

  let filteredIncidents = [...incidents];

  if (status) {
    filteredIncidents = filteredIncidents.filter(i => i.status === status);
  }
  if (severity) {
    filteredIncidents = filteredIncidents.filter(i => i.severity === severity);
  }
  if (category) {
    filteredIncidents = filteredIncidents.filter(i => i.category === category);
  }

  // Return without full timeline for list view
  const summaries = filteredIncidents.map(({ timeline, ...rest }) => ({
    ...rest,
    timelineCount: timeline.length
  }));

  res.json({
    incidents: summaries,
    total: summaries.length
  });
});

// Create incident
app.post('/api/incidents', (req: Request, res: Response) => {
  const { title, description, severity, category, reportedBy, affectedSystems } = req.body;

  if (!title || !description || !severity || !category || !reportedBy) {
    return res.status(400).json({
      error: 'Missing required fields: title, description, severity, category, reportedBy'
    });
  }

  const newIncident = {
    id: nextIncidentId++,
    title,
    description,
    severity,
    status: 'open',
    category,
    reportedBy,
    reportedAt: new Date().toISOString(),
    assignedTo: null,
    affectedSystems: affectedSystems || [],
    timeline: [
      {
        id: nextTimelineId++,
        timestamp: new Date().toISOString(),
        event: 'Incident created',
        author: reportedBy
      }
    ]
  };

  incidents.push(newIncident);

  res.status(201).json({
    message: 'Incident created successfully',
    incident: newIncident
  });
});

// Get incident details
app.get('/api/incidents/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const incident = incidents.find(i => i.id === id);

  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  res.json({ incident });
});

// Update incident status
app.put('/api/incidents/:id/status', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { status, updatedBy } = req.body;

  const incident = incidents.find(i => i.id === id);

  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  const validStatuses = ['open', 'investigating', 'contained', 'eradicated', 'resolved', 'closed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
    });
  }

  if (!updatedBy) {
    return res.status(400).json({ error: 'updatedBy is required' });
  }

  const oldStatus = incident.status;
  incident.status = status;

  // Add timeline event for status change
  incident.timeline.push({
    id: nextTimelineId++,
    timestamp: new Date().toISOString(),
    event: `Status changed from '${oldStatus}' to '${status}'`,
    author: updatedBy
  });

  res.json({
    message: 'Incident status updated successfully',
    incident
  });
});

// Add timeline event
app.post('/api/incidents/:id/timeline', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { event, author } = req.body;

  const incident = incidents.find(i => i.id === id);

  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  if (!event || !author) {
    return res.status(400).json({ error: 'event and author are required' });
  }

  const timelineEvent = {
    id: nextTimelineId++,
    timestamp: new Date().toISOString(),
    event,
    author
  };

  incident.timeline.push(timelineEvent);

  res.status(201).json({
    message: 'Timeline event added successfully',
    timelineEvent,
    incident
  });
});

// Start server
app.listen(port, () => {
  console.log(`IncidentResponse backend running on port ${port}`);
});
