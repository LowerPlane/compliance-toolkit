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
const auditEvents = [
  {
    id: 1,
    eventType: 'USER_LOGIN',
    severity: 'INFO',
    actor: 'john.doe@company.com',
    actorIp: '192.168.1.100',
    resource: 'auth-service',
    resourceId: null,
    action: 'LOGIN_SUCCESS',
    description: 'User successfully logged in',
    metadata: { userAgent: 'Mozilla/5.0', mfaUsed: true },
    timestamp: '2024-01-19T08:30:00Z'
  },
  {
    id: 2,
    eventType: 'DATA_ACCESS',
    severity: 'INFO',
    actor: 'jane.smith@company.com',
    actorIp: '192.168.1.101',
    resource: 'customer-database',
    resourceId: 'customers/1234',
    action: 'READ',
    description: 'Accessed customer record',
    metadata: { customerId: '1234', fieldsAccessed: ['name', 'email'] },
    timestamp: '2024-01-19T09:15:00Z'
  },
  {
    id: 3,
    eventType: 'CONFIG_CHANGE',
    severity: 'WARNING',
    actor: 'admin@company.com',
    actorIp: '10.0.0.50',
    resource: 'security-settings',
    resourceId: 'mfa-policy',
    action: 'UPDATE',
    description: 'Modified MFA policy settings',
    metadata: { oldValue: { required: false }, newValue: { required: true } },
    timestamp: '2024-01-19T10:00:00Z'
  },
  {
    id: 4,
    eventType: 'USER_LOGIN',
    severity: 'ERROR',
    actor: 'unknown@external.com',
    actorIp: '203.45.67.89',
    resource: 'auth-service',
    resourceId: null,
    action: 'LOGIN_FAILED',
    description: 'Failed login attempt - invalid credentials',
    metadata: { attemptCount: 3, accountLocked: false },
    timestamp: '2024-01-19T10:30:00Z'
  },
  {
    id: 5,
    eventType: 'DATA_EXPORT',
    severity: 'WARNING',
    actor: 'analyst@company.com',
    actorIp: '192.168.1.105',
    resource: 'reports',
    resourceId: 'financial-q4-2023',
    action: 'EXPORT',
    description: 'Exported financial report to CSV',
    metadata: { format: 'CSV', recordCount: 1500, fileSize: '2.3MB' },
    timestamp: '2024-01-19T11:45:00Z'
  },
  {
    id: 6,
    eventType: 'PERMISSION_CHANGE',
    severity: 'CRITICAL',
    actor: 'admin@company.com',
    actorIp: '10.0.0.50',
    resource: 'user-roles',
    resourceId: 'user/5678',
    action: 'GRANT_ADMIN',
    description: 'Granted admin privileges to user',
    metadata: { targetUser: 'bob.wilson@company.com', previousRole: 'viewer', newRole: 'admin' },
    timestamp: '2024-01-19T14:20:00Z'
  },
  {
    id: 7,
    eventType: 'API_ACCESS',
    severity: 'INFO',
    actor: 'service-account-1',
    actorIp: '10.0.1.100',
    resource: 'api-gateway',
    resourceId: '/api/v1/users',
    action: 'GET',
    description: 'API endpoint accessed',
    metadata: { responseCode: 200, latencyMs: 45 },
    timestamp: '2024-01-19T15:00:00Z'
  },
  {
    id: 8,
    eventType: 'DATA_DELETE',
    severity: 'WARNING',
    actor: 'jane.smith@company.com',
    actorIp: '192.168.1.101',
    resource: 'customer-database',
    resourceId: 'customers/9999',
    action: 'DELETE',
    description: 'Deleted customer record',
    metadata: { reason: 'GDPR request', approvedBy: 'admin@company.com' },
    timestamp: '2024-01-19T16:30:00Z'
  }
];

let nextEventId = 9;

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'audit-trail' });
});

// GET /api/events - List audit events
app.get('/api/events', (req: Request, res: Response) => {
  const { eventType, severity, actor, resource, startDate, endDate, limit, offset } = req.query;

  let result = [...auditEvents];

  // Filter by event type
  if (eventType) {
    result = result.filter(e => e.eventType === eventType);
  }

  // Filter by severity
  if (severity) {
    result = result.filter(e => e.severity === severity);
  }

  // Filter by actor
  if (actor) {
    const actorLower = (actor as string).toLowerCase();
    result = result.filter(e => e.actor.toLowerCase().includes(actorLower));
  }

  // Filter by resource
  if (resource) {
    const resourceLower = (resource as string).toLowerCase();
    result = result.filter(e => e.resource.toLowerCase().includes(resourceLower));
  }

  // Filter by date range
  if (startDate) {
    result = result.filter(e => new Date(e.timestamp) >= new Date(startDate as string));
  }

  if (endDate) {
    result = result.filter(e => new Date(e.timestamp) <= new Date(endDate as string));
  }

  // Sort by timestamp (most recent first)
  result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Pagination
  const total = result.length;
  const limitNum = parseInt(limit as string) || 50;
  const offsetNum = parseInt(offset as string) || 0;
  result = result.slice(offsetNum, offsetNum + limitNum);

  res.json({
    events: result,
    total,
    limit: limitNum,
    offset: offsetNum,
    hasMore: offsetNum + limitNum < total
  });
});

// POST /api/events - Log a new audit event
app.post('/api/events', (req: Request, res: Response) => {
  const { eventType, severity, actor, actorIp, resource, resourceId, action, description, metadata } = req.body;

  // Validation
  if (!eventType || !actor || !resource || !action) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['eventType', 'actor', 'resource', 'action']
    });
  }

  const validSeverities = ['INFO', 'WARNING', 'ERROR', 'CRITICAL'];
  const eventSeverity = severity || 'INFO';

  if (!validSeverities.includes(eventSeverity)) {
    return res.status(400).json({
      error: 'Invalid severity level',
      validValues: validSeverities
    });
  }

  const newEvent = {
    id: nextEventId++,
    eventType,
    severity: eventSeverity,
    actor,
    actorIp: actorIp || 'unknown',
    resource,
    resourceId: resourceId || null,
    action,
    description: description || `${action} on ${resource}`,
    metadata: metadata || {},
    timestamp: new Date().toISOString()
  };

  auditEvents.push(newEvent);

  res.status(201).json({
    message: 'Audit event logged successfully',
    event: newEvent
  });
});

// GET /api/events/:id - Get event details
app.get('/api/events/:id', (req: Request, res: Response) => {
  const eventId = parseInt(req.params.id);
  const event = auditEvents.find(e => e.id === eventId);

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  res.json(event);
});

// GET /api/reports - Generate audit reports
app.get('/api/reports', (req: Request, res: Response) => {
  const { reportType, startDate, endDate, groupBy } = req.query;

  let filteredEvents = [...auditEvents];

  // Filter by date range
  if (startDate) {
    filteredEvents = filteredEvents.filter(e => new Date(e.timestamp) >= new Date(startDate as string));
  }

  if (endDate) {
    filteredEvents = filteredEvents.filter(e => new Date(e.timestamp) <= new Date(endDate as string));
  }

  // Generate different report types
  const type = reportType || 'summary';

  if (type === 'summary') {
    // Summary statistics
    const severityCounts = {
      INFO: filteredEvents.filter(e => e.severity === 'INFO').length,
      WARNING: filteredEvents.filter(e => e.severity === 'WARNING').length,
      ERROR: filteredEvents.filter(e => e.severity === 'ERROR').length,
      CRITICAL: filteredEvents.filter(e => e.severity === 'CRITICAL').length
    };

    const eventTypeCounts: { [key: string]: number } = {};
    filteredEvents.forEach(e => {
      eventTypeCounts[e.eventType] = (eventTypeCounts[e.eventType] || 0) + 1;
    });

    const topActors = Object.entries(
      filteredEvents.reduce((acc: { [key: string]: number }, e) => {
        acc[e.actor] = (acc[e.actor] || 0) + 1;
        return acc;
      }, {})
    )
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([actor, count]) => ({ actor, count }));

    res.json({
      reportType: 'summary',
      generatedAt: new Date().toISOString(),
      period: {
        start: startDate || 'all time',
        end: endDate || 'now'
      },
      totalEvents: filteredEvents.length,
      severityCounts,
      eventTypeCounts,
      topActors
    });
  } else if (type === 'security') {
    // Security-focused report
    const securityEvents = filteredEvents.filter(
      e => e.severity === 'WARNING' || e.severity === 'ERROR' || e.severity === 'CRITICAL'
    );

    const failedLogins = filteredEvents.filter(
      e => e.eventType === 'USER_LOGIN' && e.action === 'LOGIN_FAILED'
    );

    const permissionChanges = filteredEvents.filter(e => e.eventType === 'PERMISSION_CHANGE');
    const dataExports = filteredEvents.filter(e => e.eventType === 'DATA_EXPORT');

    res.json({
      reportType: 'security',
      generatedAt: new Date().toISOString(),
      period: {
        start: startDate || 'all time',
        end: endDate || 'now'
      },
      securityEventsCount: securityEvents.length,
      failedLoginAttempts: failedLogins.length,
      permissionChanges: permissionChanges.length,
      dataExports: dataExports.length,
      criticalEvents: securityEvents.filter(e => e.severity === 'CRITICAL'),
      suspiciousActivities: failedLogins.map(e => ({
        actor: e.actor,
        ip: e.actorIp,
        timestamp: e.timestamp,
        details: e.metadata
      }))
    });
  } else if (type === 'compliance') {
    // Compliance report
    const dataAccessEvents = filteredEvents.filter(e => e.eventType === 'DATA_ACCESS');
    const dataDeleteEvents = filteredEvents.filter(e => e.eventType === 'DATA_DELETE');
    const configChanges = filteredEvents.filter(e => e.eventType === 'CONFIG_CHANGE');

    const uniqueActors = [...new Set(filteredEvents.map(e => e.actor))];
    const uniqueResources = [...new Set(filteredEvents.map(e => e.resource))];

    res.json({
      reportType: 'compliance',
      generatedAt: new Date().toISOString(),
      period: {
        start: startDate || 'all time',
        end: endDate || 'now'
      },
      totalAuditedEvents: filteredEvents.length,
      dataAccessCount: dataAccessEvents.length,
      dataDeleteCount: dataDeleteEvents.length,
      configChangeCount: configChanges.length,
      uniqueActors: uniqueActors.length,
      uniqueResources: uniqueResources.length,
      auditCoverage: {
        actors: uniqueActors,
        resources: uniqueResources
      }
    });
  } else {
    res.status(400).json({
      error: 'Invalid report type',
      validTypes: ['summary', 'security', 'compliance']
    });
  }
});

// GET /api/reports/export - Export audit log
app.get('/api/reports/export', (req: Request, res: Response) => {
  const { format, startDate, endDate } = req.query;

  let filteredEvents = [...auditEvents];

  if (startDate) {
    filteredEvents = filteredEvents.filter(e => new Date(e.timestamp) >= new Date(startDate as string));
  }

  if (endDate) {
    filteredEvents = filteredEvents.filter(e => new Date(e.timestamp) <= new Date(endDate as string));
  }

  // Sort by timestamp
  filteredEvents.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  if (format === 'csv') {
    const csvHeaders = 'id,eventType,severity,actor,actorIp,resource,resourceId,action,description,timestamp\n';
    const csvRows = filteredEvents.map(e =>
      `${e.id},${e.eventType},${e.severity},${e.actor},${e.actorIp},${e.resource},${e.resourceId || ''},${e.action},"${e.description}",${e.timestamp}`
    ).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=audit-log.csv');
    res.send(csvHeaders + csvRows);
  } else {
    res.json({
      exportedAt: new Date().toISOString(),
      eventCount: filteredEvents.length,
      events: filteredEvents
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Audit Trail backend running on port ${port}`);
});
