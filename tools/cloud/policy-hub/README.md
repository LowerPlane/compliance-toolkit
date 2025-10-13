# PolicyHub

Security policy management platform with version control and approval workflows.

## Features

- 📝 Policy document management
- 📊 Version control and history
- ✅ Approval workflows
- 📅 Review scheduling
- 🔍 Policy search and categorization
- 📤 Export to multiple formats

## Quick Start

```bash
# Start all services
docker-compose up -d

# Access the application
open http://localhost:5173
```

## API Endpoints

- `GET /api/policies` - List all policies
- `POST /api/policies` - Create new policy
- `GET /api/policies/:id` - Get policy details
- `PUT /api/policies/:id` - Update policy
- `DELETE /api/policies/:id` - Delete policy

## Development

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```
DATABASE_URL=postgresql://user:pass@localhost:5432/policy_hub
JWT_SECRET=your-secret-key
PORT=3001
```
