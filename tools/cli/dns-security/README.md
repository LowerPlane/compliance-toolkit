# dns-security

DNS security configuration validator - DNS security

## Features

- Comprehensive DNS security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o dns-security ./cmd
```

## Usage

### Basic Check

```bash
# Run DNS security check
dns-security

# Verbose output
dns-security --verbose

# Dry run mode
dns-security --dry-run
```

### Export Reports

```bash
# Export as JSON
dns-security --output report.json --format json

# Export as CSV
dns-security --output report.csv --format csv

# Export as HTML
dns-security --output report.html --format html
```

### Background Execution

```bash
# Run in background
dns-security --background

# Check task status
dns-security --task <task-id>

# List all tasks
dns-security --list-tasks
```

### Configuration

```bash
# Use custom configuration
dns-security --config config.json
```

## Checks Performed

1. Configuration validation
2. Security settings review
3. Access control verification
4. Encryption compliance
5. Logging configuration
6. Monitoring setup
7. Backup validation
8. Update status

## Output

### Text Output
```
=== DNS security configuration validator Report ===
Timestamp: 2024-10-11 10:00:00

Summary:
  Total Checks:  8
  Passed:        7
  Failed:        1
  Score:         87.5%
```

### JSON Output
```json
{
  "timestamp": "2024-10-11T10:00:00Z",
  "checks_passed": 7,
  "checks_failed": 1,
  "total_checks": 8,
  "score": 87.5,
  "details": [...]
}
```

## Exit Codes

- 0: All checks passed
- 1: One or more checks failed

## Examples

```bash
# Quick check
dns-security

# Detailed report
dns-security --output report.html --format html --verbose

# Background execution
dns-security --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: DNS security Check
  run: |
    dns-security --format json --output dns-security-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: dns-security-report
    path: dns-security-report.json
```

## Version

1.0.0

## License

MIT
