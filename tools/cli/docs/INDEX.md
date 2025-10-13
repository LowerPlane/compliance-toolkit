# CLI Compliance Tools - Complete Index

## Quick Start

```bash
# Build all tools
./BUILD_ALL_TOOLS.sh

# Run a tool
./bin/soc2-check

# Get help
./bin/mfa-status --help

# Verify installation
./VERIFY.sh
```

## Documentation Index

| Document | Purpose | When to Use |
|----------|---------|-------------|
| **INDEX.md** (this file) | Navigation and overview | Start here |
| **QUICK_REFERENCE.md** | Common commands and patterns | Day-to-day usage |
| **COMPLETE_SUMMARY.md** | Full implementation details | Understanding the project |
| **IMPLEMENTATION_SUMMARY.md** | Technical implementation guide | Development and customization |
| **STRUCTURE.md** | Directory tree and structure | Understanding file organization |

## 33 Tools by Category

### 🔐 Security & Access (7 tools)

| Tool | Command | Description |
|------|---------|-------------|
| soc2-check | `./bin/soc2-check` | SOC2 Trust Service Criteria compliance |
| mfa-status | `./bin/mfa-status` | Multi-factor authentication verification |
| password-policy | `./bin/password-policy` | Password policy enforcement check |
| admin-access | `./bin/admin-access` | Administrative access audit |
| access-last-used | `./bin/access-last-used` | Credential usage tracking |
| encrypt-check | `./bin/encrypt-check` | Encryption validation |
| api-key-scanner | `./bin/api-key-scanner` | Secret detection |

### 🏗️ Infrastructure (8 tools)

| Tool | Command | Description |
|------|---------|-------------|
| public-bucket | `./bin/public-bucket` | S3 bucket security scan |
| ssl-expiry | `./bin/ssl-expiry` | Certificate expiration monitor |
| firewall-rules | `./bin/firewall-rules` | Firewall rule analyzer |
| patch-status | `./bin/patch-status` | Patch management checker |
| network-scan | `./bin/network-scan` | Network security scanner |
| container-scan | `./bin/container-scan` | Container security scanner |
| dns-security | `./bin/dns-security` | DNS security validator |
| db-encryption | `./bin/db-encryption` | Database encryption checker |

### 📋 Compliance & Governance (9 tools)

| Tool | Command | Description |
|------|---------|-------------|
| compliance-ci | `./bin/compliance-ci` | CI/CD compliance validator |
| log-retention | `./bin/log-retention` | Log retention policy checker |
| training-status | `./bin/training-status` | Training completion tracker |
| gdpr-check | `./bin/gdpr-check` | GDPR compliance assessment |
| policy-version | `./bin/policy-version` | Policy version tracker |
| data-classification | `./bin/data-classification` | Data governance validator |
| compliance-score | `./bin/compliance-score` | Compliance metrics calculator |
| control-test | `./bin/control-test` | Control testing framework |
| risk-calculator | `./bin/risk-calculator` | Risk assessment tool |

### 📊 Audit & Evidence (9 tools)

| Tool | Command | Description |
|------|---------|-------------|
| email-security | `./bin/email-security` | Email security validator |
| evidence-cli | `./bin/evidence-cli` | Evidence management |
| backup-test | `./bin/backup-test` | Backup integrity tester |
| vendor-cert | `./bin/vendor-cert` | Vendor certification validator |
| incident-time | `./bin/incident-time` | Incident response calculator |
| session-timeout | `./bin/session-timeout` | Session policy checker |
| audit-prep | `./bin/audit-prep` | Audit readiness checker |
| evidence-hash | `./bin/evidence-hash` | Evidence integrity generator |
| audit-export | `./bin/audit-export` | Audit log exporter |

## Common Use Cases

### Daily Operations
```bash
# Morning security check
./bin/mfa-status
./bin/admin-access

# Continuous monitoring
./bin/firewall-rules
./bin/ssl-expiry
```

### Weekly Audits
```bash
# Security posture
./bin/soc2-check --output weekly-soc2.json --format json
./bin/password-policy --output weekly-passwords.csv --format csv

# Infrastructure
./bin/patch-status
./bin/container-scan --background
```

### Monthly Compliance
```bash
# Full compliance suite
./bin/soc2-check --output monthly-soc2.html --format html
./bin/gdpr-check --output monthly-gdpr.html --format html
./bin/compliance-score --output monthly-score.json --format json

# Evidence collection
./bin/evidence-cli
./bin/evidence-hash
```

### Pre-Audit Preparation
```bash
# Audit readiness
./bin/audit-prep
./bin/control-test

# Evidence export
./bin/audit-export --output audit-package.json --format json
./bin/evidence-hash --output evidence-checksums.csv --format csv
```

## Build Scripts

| Script | Purpose |
|--------|---------|
| `BUILD_ALL_TOOLS.sh` | Build all 33 tools |
| `GENERATE_ALL_TOOLS.sh` | Generate tool scaffolding |
| `VERIFY.sh` | Verify installation |

## Directory Structure

```
[tool-name]/
├── cmd/
│   └── main.go          # Main executable (directly in cmd/)
├── go.mod               # Module definition
└── README.md            # Tool-specific documentation
```

**Important**: `main.go` is in `cmd/`, NOT `cmd/[tool-name]/`

## Common Commands

### Build & Install
```bash
# Build all
./BUILD_ALL_TOOLS.sh

# Build one
cd soc2-check && go build -o soc2-check ./cmd

# Install system-wide
sudo cp bin/* /usr/local/bin/
```

### Run Checks
```bash
# Basic
tool-name

# With export
tool-name --output report.json --format json

# Background
tool-name --background
tool-name --task <task-id>
tool-name --list-tasks
```

### Testing
```bash
# Dry run
tool-name --dry-run

# Verbose
tool-name --verbose

# Version
tool-name --version
```

## File Locations

- **Source Code**: `/Users/apple/development/git/lowerplane/compliance-toolkit/tools/cli/[tool-name]/`
- **Binaries**: `/Users/apple/development/git/lowerplane/compliance-toolkit/tools/cli/bin/`
- **Task Data**: `/tmp/lowerplane-tasks/`
- **Reports**: User-specified via `--output` flag

## Integration Examples

### Cron Jobs
```bash
# Weekly SOC2 check
0 0 * * 0 /usr/local/bin/soc2-check --output /var/reports/soc2.json --format json

# Daily MFA status
0 6 * * * /usr/local/bin/mfa-status --output /var/reports/mfa.json --format json
```

### GitHub Actions
```yaml
- name: Compliance Check
  run: |
    ./tools/cli/bin/soc2-check --format json --output report.json
```

### Docker
```dockerfile
COPY --from=builder /app/tools/cli/bin/* /usr/local/bin/
ENTRYPOINT ["/usr/local/bin/soc2-check"]
```

## Exit Codes

- `0` - All checks passed ✅
- `1` - One or more checks failed ❌

## Support & Troubleshooting

### Build Issues
1. Check Go version: `go version` (need 1.21+)
2. Clean build: `rm -rf bin/ && ./BUILD_ALL_TOOLS.sh`
3. Check dependencies: `cd [tool] && go mod tidy`

### Runtime Issues
1. Check version: `tool-name --version`
2. Use verbose mode: `tool-name --verbose`
3. Try dry run: `tool-name --dry-run`

### Background Task Issues
1. List tasks: `tool-name --list-tasks`
2. Check status: `tool-name --task <id>`
3. Clear old tasks: `rm -rf /tmp/lowerplane-tasks/*.json`

## Quick Status Check

```bash
# Verify everything is working
./VERIFY.sh

# Test a tool
./bin/soc2-check --version
./bin/soc2-check --dry-run

# Check all binaries exist
ls -1 bin/ | wc -l  # Should output: 33
```

## Statistics

- **Total Tools**: 33
- **Lines of Code**: 10,659
- **Total Files**: 139 (99 source files + 3 scripts + 4 docs + 33 binaries)
- **Binary Size**: ~5MB each, 165MB total
- **Build Time**: ~30 seconds for all tools
- **Go Version**: 1.21+

## Next Steps

1. **Review** - Read QUICK_REFERENCE.md for common patterns
2. **Customize** - Add your specific compliance checks
3. **Integrate** - Set up CI/CD pipelines
4. **Deploy** - Install tools in your environment
5. **Schedule** - Set up automated compliance checks
6. **Monitor** - Review reports regularly

## Resources

- **Go Documentation**: https://go.dev/doc/
- **Module Structure**: See STRUCTURE.md
- **Implementation Details**: See COMPLETE_SUMMARY.md
- **Quick Commands**: See QUICK_REFERENCE.md

---

**Status**: ✅ All 33 tools ready for production use

**Version**: 1.0.0

**Last Updated**: 2025-10-11
