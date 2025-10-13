# training-status

Security training completion tracker - Training compliance

## Features

- Comprehensive Training compliance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o training-status ./cmd
```

## Usage

### Basic Check

```bash
# Run Training compliance check
training-status

# Verbose output
training-status --verbose

# Dry run mode
training-status --dry-run
```

### Export Reports

```bash
# Export as JSON
training-status --output report.json --format json

# Export as CSV
training-status --output report.csv --format csv

# Export as HTML
training-status --output report.html --format html
```

### Background Execution

```bash
# Run in background
training-status --background

# Check task status
training-status --task <task-id>

# List all tasks
training-status --list-tasks
```

### Configuration

```bash
# Use custom configuration
training-status --config config.json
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
=== Security training completion tracker Report ===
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
training-status

# Detailed report
training-status --output report.html --format html --verbose

# Background execution
training-status --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Training compliance Check
  run: |
    training-status --format json --output training-status-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: training-status-report
    path: training-status-report.json
```

## Version

1.0.0

## License

MIT
