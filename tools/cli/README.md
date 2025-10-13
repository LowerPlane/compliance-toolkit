# CLI Compliance Tools

**33 production-ready CLI tools for security and compliance automation**

## Quick Start

```bash
# Build all 33 tools
./BUILD_ALL_TOOLS.sh

# Run a tool
./bin/soc2-check

# Get help
./bin/mfa-status --help
```

## What's Included

✅ **33 CLI Tools** - Complete suite of compliance automation tools
✅ **Background Execution** - Async task support for long-running checks
✅ **Multi-Format Export** - JSON, CSV, and HTML reports
✅ **Production Ready** - Error handling, logging, and exit codes
✅ **Comprehensive Documentation** - README for each tool
✅ **100% Build Success** - All tools compile and run successfully

## Directory Structure

Each tool follows this **simplified** structure:

```
[tool-name]/
├── cmd/
│   └── main.go          # Main executable (directly in cmd/)
├── go.mod               # Module definition
└── README.md            # Tool documentation
```

**Important**: `main.go` is placed **directly in `cmd/`**, NOT in `cmd/[tool-name]/`.

## All 33 Tools

### Security & Access (7)
- `soc2-check` - SOC2 compliance assessment
- `mfa-status` - MFA verification
- `password-policy` - Password security
- `admin-access` - Admin access audit
- `access-last-used` - Credential tracking
- `encrypt-check` - Encryption validation
- `api-key-scanner` - Secret detection

### Infrastructure (8)
- `public-bucket` - Bucket security
- `ssl-expiry` - Certificate monitoring
- `firewall-rules` - Firewall audit
- `patch-status` - Patch management
- `network-scan` - Network security
- `container-scan` - Container security
- `dns-security` - DNS security
- `db-encryption` - Database encryption

### Compliance & Governance (9)
- `compliance-ci` - CI/CD compliance
- `log-retention` - Log management
- `training-status` - Training compliance
- `gdpr-check` - GDPR compliance
- `policy-version` - Policy management
- `data-classification` - Data governance
- `compliance-score` - Compliance metrics
- `control-test` - Control testing
- `risk-calculator` - Risk assessment

### Audit & Evidence (9)
- `email-security` - Email security
- `evidence-cli` - Evidence management
- `backup-test` - Backup validation
- `vendor-cert` - Vendor management
- `incident-time` - Incident metrics
- `session-timeout` - Session management
- `audit-prep` - Audit readiness
- `evidence-hash` - Evidence integrity
- `audit-export` - Audit export

## Common Usage

```bash
# Run a check
./bin/soc2-check

# Export report
./bin/gdpr-check --output report.html --format html

# Background execution
./bin/container-scan --background

# Dry run
./bin/password-policy --dry-run

# Verbose output
./bin/mfa-status --verbose
```

## Building

### Build All Tools
```bash
./BUILD_ALL_TOOLS.sh
```

### Build Individual Tool
```bash
cd soc2-check
go build -o soc2-check ./cmd
```

### Install System-wide
```bash
sudo cp bin/* /usr/local/bin/
```

## Documentation

- **INDEX.md** - Complete index and navigation
- **QUICK_REFERENCE.md** - Common commands and patterns
- **COMPLETE_SUMMARY.md** - Full implementation details
- **IMPLEMENTATION_SUMMARY.md** - Technical guide
- **STRUCTURE.md** - Directory structure details

## Features

All tools include:
- ✅ Background task execution (`--background`)
- ✅ Multiple export formats (`--format json|csv|html`)
- ✅ Comprehensive reporting (`--output file`)
- ✅ Dry-run mode (`--dry-run`)
- ✅ Verbose logging (`--verbose`)
- ✅ Version information (`--version`)

## Verification

```bash
# Verify all tools are correctly built
./VERIFY.sh
```

Expected output:
```
Status: ALL CHECKS PASSED ✓
```

## CI/CD Integration

### GitHub Actions
```yaml
- name: Compliance Check
  run: |
    cd tools/cli
    ./BUILD_ALL_TOOLS.sh
    ./bin/soc2-check --format json --output report.json
```

### Scheduled Execution
```bash
# Crontab entry for weekly SOC2 check
0 0 * * 0 /usr/local/bin/soc2-check --output /var/reports/soc2.json --format json
```

## Requirements

- Go 1.21 or later
- Linux, macOS, or Windows
- 165MB disk space for all binaries

## Build Status

```
Successfully built: 33/33 tools
Failed: 0/33 tools
Binary location: ./bin/
```

## Statistics

- **Total Tools**: 33
- **Lines of Code**: 10,659
- **Binary Size**: ~5MB each (165MB total)
- **Documentation**: 139 files
- **Build Time**: ~30 seconds

## Exit Codes

- `0` - All checks passed
- `1` - One or more checks failed

## License

MIT

## Version

1.0.0

---

**Start Here**: Read INDEX.md for complete navigation and usage guide.
