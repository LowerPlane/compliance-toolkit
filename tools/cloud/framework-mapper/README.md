# FrameworkMapper

Map controls across different compliance frameworks (SOC 2, ISO 27001, GDPR, HIPAA).

## Features

- 🗺️ Control mapping across frameworks
- 📋 Evidence requirement mapping
- 🔄 Framework crosswalk reports
- 📊 Coverage gap analysis
- 📝 Control implementation guides
- 📈 Maturity assessment

## Quick Start

```bash
cd tools/cloud/framework-mapper
docker-compose up -d

# Access at http://localhost:3004
```

## Supported Frameworks

- **SOC 2** - Trust Services Criteria
- **ISO 27001:2022** - Annex A controls
- **GDPR** - Articles and requirements
- **HIPAA** - Security and Privacy Rules
- **PCI DSS v4.0** - Payment card security
- **NIST CSF** - Cybersecurity Framework
- **NIST 800-53** - Security controls
- **CIS Controls** - Critical security controls

## Features

### Control Mapping

```
SOC 2 CC6.1 → ISO 27001 A.9.2.1
             → GDPR Article 32
             → HIPAA §164.308(a)(3)
             → PCI DSS 8.1
```

### Gap Analysis

Identify unmapped controls:
- Controls without evidence
- Missing implementations
- Coverage gaps across frameworks

### Evidence Mapping

Track which evidence satisfies multiple controls:
- Password policy → CC6.1, A.9.2.1, Article 32
- Access logs → CC7.2, A.12.4.1, §164.312(b)

## API Endpoints

- `GET /api/frameworks` - List all frameworks
- `GET /api/controls/:framework` - Get framework controls
- `POST /api/mappings` - Create control mapping
- `GET /api/mappings/crosswalk` - Generate crosswalk report
- `GET /api/evidence/:control` - Get evidence requirements

## Usage

1. Select primary framework (e.g., SOC 2)
2. Choose additional frameworks to map
3. Review automated mappings
4. Customize mappings as needed
5. Export crosswalk report
6. Use for gap analysis

## Example Mapping

```json
{
  "control_id": "SOC2-CC6.1",
  "description": "Logical access controls",
  "mappings": [
    {
      "framework": "ISO 27001",
      "control": "A.9.2.1",
      "match_level": "exact"
    },
    {
      "framework": "GDPR",
      "article": "32",
      "match_level": "partial"
    }
  ]
}
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@postgres:5432/framework_mapper
```
