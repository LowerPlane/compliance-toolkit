# VendorRisk

Third-party vendor risk assessment and security questionnaire management platform.

## Features

- 📋 Security questionnaire templates
- 📊 Vendor risk scoring
- 📄 SOC 2 report collection
- 🔐 Certification tracking (ISO 27001, PCI DSS)
- 📧 Automated vendor communications
- 📈 Risk dashboard and analytics
- 🔔 Renewal reminders

## Quick Start

```bash
cd tools/cloud/vendor-risk
docker-compose up -d

# Access at http://localhost:3003
```

## Architecture

```
vendor-risk/
├── frontend/          # React + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── VendorList.tsx
│   │   │   ├── RiskDashboard.tsx
│   │   │   └── Questionnaire.tsx
│   │   └── pages/
│   └── package.json
├── backend/           # Node.js + Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── services/
│   └── package.json
└── docker-compose.yml
```

## API Endpoints

- `GET /api/vendors` - List all vendors
- `POST /api/vendors` - Add new vendor
- `GET /api/vendors/:id/risk-score` - Get risk assessment
- `POST /api/vendors/:id/questionnaire` - Send questionnaire
- `PUT /api/vendors/:id/documents` - Upload vendor documents

## Risk Scoring

Vendors are scored based on:
- Data access level (0-25 points)
- Security certifications (0-25 points)
- Questionnaire responses (0-25 points)
- Historical incidents (0-25 points)

**Total Score:**
- 0-40: High Risk ❌
- 41-70: Medium Risk ⚠️
- 71-100: Low Risk ✅

## Questionnaire Templates

Built-in templates:
- SOC 2 Security Questionnaire
- GDPR Data Processing
- ISO 27001 Compliance
- PCI DSS (for payment processors)
- Custom questionnaires

## Usage

1. Add vendors to the system
2. Send security questionnaires
3. Collect SOC 2 reports and certifications
4. Review and score vendor responses
5. Track renewals and updates
6. Generate vendor risk reports for auditors

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/vendor_risk
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=your-key
AWS_S3_BUCKET=vendor-documents
```
