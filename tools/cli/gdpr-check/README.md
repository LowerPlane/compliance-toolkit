# gdpr-check

GDPR compliance assessment tool - GDPR compliance

## Features

- Comprehensive GDPR compliance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o gdpr-check ./cmd
```

## Usage

### Basic Check

```bash
# Run GDPR compliance check
gdpr-check

# Verbose output
gdpr-check --verbose

# Dry run mode
gdpr-check --dry-run
```

### Export Reports

```bash
# Export as JSON
gdpr-check --output report.json --format json

# Export as CSV
gdpr-check --output report.csv --format csv

# Export as HTML
gdpr-check --output report.html --format html
```

### Background Execution

```bash
# Run in background
gdpr-check --background

# Check task status
gdpr-check --task <task-id>

# List all tasks
gdpr-check --list-tasks
```

### Configuration

```bash
# Use custom configuration
gdpr-check --config config.json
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
=== GDPR compliance assessment tool Report ===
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
gdpr-check

# Detailed report
gdpr-check --output report.html --format html --verbose

# Background execution
gdpr-check --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: GDPR compliance Check
  run: |
    gdpr-check --format json --output gdpr-check-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: gdpr-check-report
    path: gdpr-check-report.json
```

## Version

1.0.0

## License

MIT
