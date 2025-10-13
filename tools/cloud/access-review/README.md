# AccessReview

Automated quarterly access review platform for SOC 2 compliance.

## Features

- 👥 User access review workflows
- ✅ Manager approval tracking
- 📧 Automated email notifications
- 📊 Access reports and analytics
- 🔄 Integration with AWS, Okta, Azure AD
- 📅 Scheduled quarterly reviews
- 📋 Audit trail and evidence collection

## Quick Start

```bash
cd tools/cloud/access-review
docker-compose up -d

# Access at http://localhost:3002
```

## Architecture

```
access-review/
├── frontend/          # React 18 + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── backend/           # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
└── docker-compose.yml
```

## API Endpoints

- `GET /api/reviews` - List all access reviews
- `POST /api/reviews` - Create new review
- `GET /api/reviews/:id` - Get review details
- `PUT /api/reviews/:id/approve` - Approve access
- `PUT /api/reviews/:id/revoke` - Revoke access

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/access_review
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
JWT_SECRET=your-secret
```

## Usage

1. Connect identity providers (AWS, Okta, Azure AD)
2. Configure review schedule (quarterly recommended)
3. System sends review requests to managers
4. Managers approve/revoke access
5. Generate compliance reports

## SOC 2 Compliance

Supports CC6.2 and CC6.3 requirements:
- Regular access reviews
- Principle of least privilege
- Segregation of duties
- Audit trail
