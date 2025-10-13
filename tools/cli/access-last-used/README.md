# access-last-used

IAM access key and credential usage tracker - Access tracking

## Features

- Comprehensive Access tracking checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o access-last-used ./cmd
```

## Usage

### Basic Check

```bash
# Run Access tracking check
access-last-used

# Verbose output
access-last-used --verbose

# Dry run mode
access-last-used --dry-run
```

### Export Reports

```bash
# Export as JSON
access-last-used --output report.json --format json

# Export as CSV
access-last-used --output report.csv --format csv

# Export as HTML
access-last-used --output report.html --format html
```

### Background Execution

```bash
# Run in background
access-last-used --background

# Check task status
access-last-used --task <task-id>

# List all tasks
access-last-used --list-tasks
```

### Configuration

```bash
# Use custom configuration
access-last-used --config config.json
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
=== IAM access key and credential usage tracker Report ===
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
access-last-used

# Detailed report
access-last-used --output report.html --format html --verbose

# Background execution
access-last-used --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Access tracking Check
  run: |
    access-last-used --format json --output access-last-used-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: access-last-used-report
    path: access-last-used-report.json
```

## Version

1.0.0

## License

MIT
