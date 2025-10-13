# CloudCompliance Scanner

Real-time cloud infrastructure compliance monitoring and scanning platform.

## Features

- ☁️ Multi-cloud support (AWS, GCP, Azure)
- 🔍 Continuous compliance scanning
- 🚨 Real-time alerting
- 📊 Compliance dashboards
- 📈 Drift detection
- 🔄 Auto-remediation (optional)
- 📋 SOC 2, ISO 27001, GDPR frameworks

## Quick Start

```bash
cd tools/cloud/cloud-scanner
docker-compose up -d

# Access at http://localhost:3005
```

## Architecture

```
cloud-scanner/
├── frontend/          # React dashboard
├── backend/           # Node.js API
├── scanner/           # Go scanning engine
│   ├── aws/
│   ├── gcp/
│   └── azure/
└── docker-compose.yml
```

## Scanning Engine (Go)

The scanner is built in Go for high performance:

```go
// AWS S3 bucket scanning
scanner.ScanS3Buckets(ctx)

// EC2 security groups
scanner.ScanSecurityGroups(ctx)

// IAM policies and roles
scanner.ScanIAMPolicies(ctx)
```

## API Endpoints

- `POST /api/scans/start` - Start new scan
- `GET /api/scans/:id` - Get scan status
- `GET /api/findings` - List all findings
- `PUT /api/findings/:id/remediate` - Auto-remediate issue
- `GET /api/compliance/score` - Get compliance score

## Compliance Checks

**AWS (50+ checks):**
- S3 bucket encryption
- Security group rules
- IAM password policies
- CloudTrail logging
- VPC flow logs
- RDS encryption

**GCP (40+ checks):**
- Storage bucket policies
- Firewall rules
- IAM service accounts
- Cloud KMS encryption
- VPC network configuration

**Azure (40+ checks):**
- Storage account encryption
- Network security groups
- Key Vault secrets
- Activity log alerts
- RBAC assignments

## Background Scanning

The Go-based scanner runs continuously:

```yaml
scan_config:
  interval: 1h
  providers:
    - aws
    - gcp
    - azure
  frameworks:
    - soc2
    - iso27001
    - gdpr
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/cloud_scanner
AWS_REGION=us-east-1
GCP_PROJECT_ID=my-project
AZURE_SUBSCRIPTION_ID=sub-id
SCAN_INTERVAL=1h
ENABLE_AUTO_REMEDIATION=false
```

## Usage

1. Connect cloud accounts
2. Configure scan schedule
3. Select compliance frameworks
4. Review findings dashboard
5. Remediate issues manually or automatically
6. Export compliance reports
