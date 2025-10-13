# email-security

Email security configuration validator - Email security

## Features

- Comprehensive Email security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o email-security ./cmd
```

## Usage

### Basic Check

```bash
# Run Email security check
email-security

# Verbose output
email-security --verbose

# Dry run mode
email-security --dry-run
```

### Export Reports

```bash
# Export as JSON
email-security --output report.json --format json

# Export as CSV
email-security --output report.csv --format csv

# Export as HTML
email-security --output report.html --format html
```

### Background Execution

```bash
# Run in background
email-security --background

# Check task status
email-security --task <task-id>

# List all tasks
email-security --list-tasks
```

### Configuration

```bash
# Use custom configuration
email-security --config config.json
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
=== Email security configuration validator Report ===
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
email-security

# Detailed report
email-security --output report.html --format html --verbose

# Background execution
email-security --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Email security Check
  run: |
    email-security --format json --output email-security-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: email-security-report
    path: email-security-report.json
```

## Version

1.0.0

## License

MIT
