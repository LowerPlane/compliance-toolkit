# Quick Reference - CLI Compliance Tools

## Build Commands

```bash
# Build all 33 tools
./BUILD_ALL_TOOLS.sh

# Build individual tool
cd soc2-check && go build -o soc2-check ./cmd

# Install system-wide
sudo cp bin/* /usr/local/bin/
```

## Common Usage Patterns

### Basic Checks
```bash
soc2-check                    # SOC2 compliance assessment
mfa-status                    # MFA verification
public-bucket                 # S3 bucket security scan
password-policy               # Password policy check
ssl-expiry                    # Certificate expiration
```

### Export Reports
```bash
tool-name --output report.json --format json
tool-name --output report.csv --format csv
tool-name --output report.html --format html
```

### Background Execution
```bash
tool-name --background                    # Start background task
tool-name --task <task-id>                # Check task status
tool-name --list-tasks                    # List all tasks
```

### Testing
```bash
tool-name --dry-run                       # Dry run mode
tool-name --verbose                       # Verbose output
tool-name --version                       # Show version
```

## All 33 Tools Quick List

### Security & Access (7 tools)
```bash
soc2-check              # SOC2 compliance
mfa-status              # MFA verification
password-policy         # Password security
admin-access            # Admin access audit
access-last-used        # Credential usage tracking
encrypt-check           # Encryption validation
api-key-scanner         # Secret detection
```

### Infrastructure (8 tools)
```bash
public-bucket           # Bucket security
ssl-expiry              # Certificate monitoring
firewall-rules          # Firewall audit
patch-status            # Patch management
network-scan            # Network security
container-scan          # Container security
dns-security            # DNS security
db-encryption           # Database encryption
```

### Compliance & Governance (9 tools)
```bash
compliance-ci           # CI/CD compliance
log-retention           # Log management
training-status         # Training compliance
gdpr-check              # GDPR compliance
policy-version          # Policy management
data-classification     # Data governance
compliance-score        # Compliance metrics
control-test            # Control testing
risk-calculator         # Risk assessment
```

### Audit & Evidence (9 tools)
```bash
email-security          # Email security
evidence-cli            # Evidence management
backup-test             # Backup validation
vendor-cert             # Vendor management
incident-time           # Incident metrics
session-timeout         # Session management
audit-prep              # Audit readiness
evidence-hash           # Evidence integrity
audit-export            # Audit export
```

## Directory Structure

```
[tool-name]/
├── cmd/
│   └── main.go          # Main executable
├── go.mod               # Module definition
└── README.md            # Documentation
```

## CI/CD Integration

### GitHub Actions
```yaml
- name: Compliance Check
  run: |
    ./tools/cli/BUILD_ALL_TOOLS.sh
    ./tools/cli/bin/soc2-check --format json --output report.json
```

### GitLab CI
```yaml
compliance:
  script:
    - cd tools/cli && ./BUILD_ALL_TOOLS.sh
    - ./bin/gdpr-check --format html --output report.html
  artifacts:
    paths:
      - report.html
```

## Scheduled Execution

```bash
# Crontab examples
0 0 * * 0 /usr/local/bin/soc2-check --output /var/reports/soc2.json --format json
0 6 * * * /usr/local/bin/mfa-status --output /var/reports/mfa.json --format json
0 0 1 * * /usr/local/bin/gdpr-check --output /var/reports/gdpr.html --format html
```

## Exit Codes

- `0` = All checks passed
- `1` = One or more checks failed

## Binary Locations

After build: `/Users/apple/development/git/lowerplane/compliance-toolkit/tools/cli/bin/`

## Version

All tools: `1.0.0`
