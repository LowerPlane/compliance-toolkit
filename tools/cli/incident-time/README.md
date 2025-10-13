# incident-time

Incident response time calculator - Incident metrics

## Features

- Comprehensive Incident metrics checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o incident-time ./cmd
```

## Usage

### Basic Check

```bash
# Run Incident metrics check
incident-time

# Verbose output
incident-time --verbose

# Dry run mode
incident-time --dry-run
```

### Export Reports

```bash
# Export as JSON
incident-time --output report.json --format json

# Export as CSV
incident-time --output report.csv --format csv

# Export as HTML
incident-time --output report.html --format html
```

### Background Execution

```bash
# Run in background
incident-time --background

# Check task status
incident-time --task <task-id>

# List all tasks
incident-time --list-tasks
```

### Configuration

```bash
# Use custom configuration
incident-time --config config.json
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
=== Incident response time calculator Report ===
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
incident-time

# Detailed report
incident-time --output report.html --format html --verbose

# Background execution
incident-time --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Incident metrics Check
  run: |
    incident-time --format json --output incident-time-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: incident-time-report
    path: incident-time-report.json
```

## Version

1.0.0

## License

MIT
