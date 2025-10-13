# log-retention

Log retention policy compliance checker - Log management

## Features

- Comprehensive Log management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o log-retention ./cmd
```

## Usage

### Basic Check

```bash
# Run Log management check
log-retention

# Verbose output
log-retention --verbose

# Dry run mode
log-retention --dry-run
```

### Export Reports

```bash
# Export as JSON
log-retention --output report.json --format json

# Export as CSV
log-retention --output report.csv --format csv

# Export as HTML
log-retention --output report.html --format html
```

### Background Execution

```bash
# Run in background
log-retention --background

# Check task status
log-retention --task <task-id>

# List all tasks
log-retention --list-tasks
```

### Configuration

```bash
# Use custom configuration
log-retention --config config.json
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
=== Log retention policy compliance checker Report ===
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
log-retention

# Detailed report
log-retention --output report.html --format html --verbose

# Background execution
log-retention --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Log management Check
  run: |
    log-retention --format json --output log-retention-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: log-retention-report
    path: log-retention-report.json
```

## Version

1.0.0

## License

MIT
