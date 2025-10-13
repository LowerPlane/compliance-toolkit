# backup-test

Backup integrity and recovery tester - Backup validation

## Features

- Comprehensive Backup validation checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o backup-test ./cmd
```

## Usage

### Basic Check

```bash
# Run Backup validation check
backup-test

# Verbose output
backup-test --verbose

# Dry run mode
backup-test --dry-run
```

### Export Reports

```bash
# Export as JSON
backup-test --output report.json --format json

# Export as CSV
backup-test --output report.csv --format csv

# Export as HTML
backup-test --output report.html --format html
```

### Background Execution

```bash
# Run in background
backup-test --background

# Check task status
backup-test --task <task-id>

# List all tasks
backup-test --list-tasks
```

### Configuration

```bash
# Use custom configuration
backup-test --config config.json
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
=== Backup integrity and recovery tester Report ===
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
backup-test

# Detailed report
backup-test --output report.html --format html --verbose

# Background execution
backup-test --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Backup validation Check
  run: |
    backup-test --format json --output backup-test-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: backup-test-report
    path: backup-test-report.json
```

## Version

1.0.0

## License

MIT
