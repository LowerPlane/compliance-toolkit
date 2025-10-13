# control-test

Security control testing framework - Control testing

## Features

- Comprehensive Control testing checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o control-test ./cmd
```

## Usage

### Basic Check

```bash
# Run Control testing check
control-test

# Verbose output
control-test --verbose

# Dry run mode
control-test --dry-run
```

### Export Reports

```bash
# Export as JSON
control-test --output report.json --format json

# Export as CSV
control-test --output report.csv --format csv

# Export as HTML
control-test --output report.html --format html
```

### Background Execution

```bash
# Run in background
control-test --background

# Check task status
control-test --task <task-id>

# List all tasks
control-test --list-tasks
```

### Configuration

```bash
# Use custom configuration
control-test --config config.json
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
=== Security control testing framework Report ===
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
control-test

# Detailed report
control-test --output report.html --format html --verbose

# Background execution
control-test --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Control testing Check
  run: |
    control-test --format json --output control-test-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: control-test-report
    path: control-test-report.json
```

## Version

1.0.0

## License

MIT
