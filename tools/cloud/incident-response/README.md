# IncidentResponse

Security incident management and response tracking platform.

## Features

- 🚨 Incident tracking and management
- ⏱️ Response time monitoring
- 📋 Incident classification
- 📊 SLA compliance tracking
- 📝 Post-incident reports
- 🔔 Alert integrations
- 📈 Metrics and analytics

## Quick Start

```bash
cd tools/cloud/incident-response
docker-compose up -d

# Access at http://localhost:3009
```

## Incident Severity Levels

- **P0 (Critical)** - System down, data breach (Response: 15 min)
- **P1 (High)** - Major functionality impaired (Response: 1 hour)
- **P2 (Medium)** - Minor functionality impaired (Response: 4 hours)
- **P3 (Low)** - Cosmetic or minor issues (Response: 24 hours)

## API Endpoints

- `POST /api/incidents` - Create new incident
- `GET /api/incidents/:id` - Get incident details
- `PUT /api/incidents/:id/assign` - Assign responder
- `PUT /api/incidents/:id/resolve` - Resolve incident
- `POST /api/incidents/:id/timeline` - Add timeline entry
- `GET /api/metrics` - Get response metrics

## Incident Workflow

```
Detection → Triage → Assignment → Investigation → Containment →
Resolution → Post-Incident Review → Lessons Learned
```

## Incident Template

```json
{
  "title": "Unauthorized access attempt",
  "severity": "P1",
  "type": "security",
  "status": "investigating",
  "detected_at": "2025-01-15T10:30:00Z",
  "detected_by": "monitoring-system",
  "assigned_to": "security-team",
  "description": "Multiple failed login attempts from unknown IP",
  "impact": "Potential security breach",
  "actions_taken": [],
  "timeline": []
}
```

## SOC 2 Requirements (CC7.3)

- Incident response procedures
- Defined severity levels
- Response time SLAs
- Incident documentation
- Post-incident review
- Lessons learned
- Communication plan

## Features

### Timeline Tracking

```
10:30 - Incident detected by IDS
10:32 - Security team notified
10:35 - Investigation started
10:45 - Source IP blocked
11:00 - Root cause identified
11:30 - Incident resolved
```

### Integrations

- **Alerting**: PagerDuty, Opsgenie
- **Communication**: Slack, Microsoft Teams
- **Monitoring**: DataDog, Splunk
- **Ticketing**: Jira, ServiceNow

### Metrics Dashboard

- Mean Time to Detect (MTTD)
- Mean Time to Respond (MTTR)
- Mean Time to Resolve (MTTR)
- SLA compliance rate
- Incident trends

## Post-Incident Report

Auto-generated report includes:
1. Executive summary
2. Timeline of events
3. Root cause analysis
4. Actions taken
5. Preventive measures
6. Lessons learned

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/incident_response
PAGERDUTY_API_KEY=your-key
SLACK_WEBHOOK_URL=https://hooks.slack.com/...
SLA_P0_MINUTES=15
SLA_P1_MINUTES=60
```

## Usage

1. Create incident (manual or automated)
2. Assign to incident commander
3. Investigate and document actions
4. Contain and resolve
5. Generate post-incident report
6. Track metrics and improve
