# AuditTrail

Centralized audit logging and activity monitoring platform.

## Features

- 📝 Centralized audit log collection
- 🔍 Full-text search (Elasticsearch)
- 🎯 Real-time activity monitoring
- 🚨 Anomaly detection
- 📊 Activity dashboards
- 📤 Log export for auditors
- 🔐 Tamper-proof logging

## Quick Start

```bash
cd tools/cloud/audit-trail
docker-compose up -d

# Access at http://localhost:3006
```

## Architecture

```
audit-trail/
├── frontend/          # React dashboard
├── backend/           # Node.js API
├── elasticsearch/     # Log storage
├── logstash/          # Log ingestion
└── kibana/           # Visualization
```

## Log Sources

**Supported integrations:**
- AWS CloudTrail
- GCP Cloud Audit Logs
- Azure Activity Logs
- Okta System Logs
- GitHub Audit Log
- Application logs (via API)

## API Endpoints

- `POST /api/logs` - Ingest log entry
- `GET /api/logs/search` - Search logs
- `GET /api/logs/export` - Export logs for audit
- `GET /api/activity/users/:id` - User activity
- `GET /api/activity/resources/:id` - Resource access

## Log Format

```json
{
  "timestamp": "2025-01-15T10:30:00Z",
  "event_type": "user.login",
  "user_id": "user@example.com",
  "ip_address": "203.0.113.1",
  "resource": "application",
  "action": "login",
  "result": "success",
  "metadata": {}
}
```

## Search Examples

```bash
# Find all admin actions
GET /api/logs/search?q=action:admin*

# Failed login attempts
GET /api/logs/search?q=event_type:user.login AND result:failure

# Activity by user
GET /api/logs/search?q=user_id:user@example.com

# Time range
GET /api/logs/search?from=2025-01-01&to=2025-01-31
```

## Compliance Features

- **Immutability**: Logs cannot be modified or deleted
- **Retention**: Configurable retention (7 years for SOC 2)
- **Integrity**: Cryptographic hashing
- **Access Control**: Role-based access
- **Export**: CSV/JSON for auditors

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/audit_trail
ELASTICSEARCH_URL=http://elasticsearch:9200
LOG_RETENTION_DAYS=2555
ENABLE_HASHING=true
```

## Usage

1. Configure log sources
2. Ingest logs via API or integrations
3. Monitor real-time activity
4. Set up alerts for suspicious activity
5. Search and analyze logs
6. Export logs for auditors
