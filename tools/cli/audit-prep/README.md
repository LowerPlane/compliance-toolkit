# audit-prep

Audit preparation and readiness checker - Audit readiness

## Features

- Comprehensive Audit readiness checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o audit-prep ./cmd
```

## Usage

### Basic Check

```bash
# Run Audit readiness check
audit-prep

# Verbose output
audit-prep --verbose

# Dry run mode
audit-prep --dry-run
```

### Export Reports

```bash
# Export as JSON
audit-prep --output report.json --format json

# Export as CSV
audit-prep --output report.csv --format csv

# Export as HTML
audit-prep --output report.html --format html
```

### Background Execution

```bash
# Run in background
audit-prep --background

# Check task status
audit-prep --task <task-id>

# List all tasks
audit-prep --list-tasks
```

### Configuration

```bash
# Use custom configuration
audit-prep --config config.json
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
=== Audit preparation and readiness checker Report ===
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
audit-prep

# Detailed report
audit-prep --output report.html --format html --verbose

# Background execution
audit-prep --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Audit readiness Check
  run: |
    audit-prep --format json --output audit-prep-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: audit-prep-report
    path: audit-prep-report.json
```

## Version

1.0.0

## License

MIT
