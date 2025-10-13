# TrainingTracker

Security awareness training tracking and compliance platform.

## Features

- 📚 Training course management
- 👥 Employee enrollment tracking
- ✅ Completion status monitoring
- 📧 Automated reminders
- 📊 Compliance reports
- 🎓 Certificate generation
- 📅 Annual recertification tracking

## Quick Start

```bash
cd tools/cloud/training-tracker
docker-compose up -d

# Access at http://localhost:3007
```

## Training Modules

Built-in courses:
- Security Awareness Fundamentals
- Phishing Prevention
- Password Security
- Data Classification
- Incident Response
- Privacy and GDPR
- Social Engineering
- Secure Remote Work

## API Endpoints

- `GET /api/courses` - List training courses
- `POST /api/enrollments` - Enroll employees
- `GET /api/enrollments/:id/status` - Check completion
- `PUT /api/enrollments/:id/complete` - Mark complete
- `GET /api/reports/compliance` - Generate compliance report

## Compliance Requirements

**SOC 2 (CC1.4):**
- Annual security awareness training
- Role-based training
- New hire training
- Training records retention

**ISO 27001 (A.7.2.2):**
- Regular security awareness training
- Policy and procedure training
- Training effectiveness evaluation

## Features

### Automated Workflows

```yaml
new_hire:
  - Day 1: Security awareness training
  - Week 1: Role-specific training
  - Month 1: Quiz and certification

annual_refresh:
  - Send reminder 30 days before expiration
  - Escalate to manager at 15 days
  - Report non-compliance at 0 days
```

### Reporting

- Training completion rates
- Overdue training by department
- Compliance status by employee
- Historical training records
- Certificate archive

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/training_tracker
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
CERTIFICATE_STORAGE=s3://training-certs
```

## Usage

1. Upload or create training courses
2. Enroll employees (bulk or individual)
3. Send training invitations
4. Track completion status
5. Generate compliance reports
6. Archive certificates for audits
