# api-key-scanner

API key and secret scanner - Secret detection

## Features

- Comprehensive Secret detection checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o api-key-scanner ./cmd
```

## Usage

### Basic Check

```bash
# Run Secret detection check
api-key-scanner

# Verbose output
api-key-scanner --verbose

# Dry run mode
api-key-scanner --dry-run
```

### Export Reports

```bash
# Export as JSON
api-key-scanner --output report.json --format json

# Export as CSV
api-key-scanner --output report.csv --format csv

# Export as HTML
api-key-scanner --output report.html --format html
```

### Background Execution

```bash
# Run in background
api-key-scanner --background

# Check task status
api-key-scanner --task <task-id>

# List all tasks
api-key-scanner --list-tasks
```

### Configuration

```bash
# Use custom configuration
api-key-scanner --config config.json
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
=== API key and secret scanner Report ===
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
api-key-scanner

# Detailed report
api-key-scanner --output report.html --format html --verbose

# Background execution
api-key-scanner --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Secret detection Check
  run: |
    api-key-scanner --format json --output api-key-scanner-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: api-key-scanner-report
    path: api-key-scanner-report.json
```

## Version

1.0.0

## License

MIT
