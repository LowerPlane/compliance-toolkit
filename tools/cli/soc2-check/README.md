# soc2-check

SOC2 Trust Service Criteria compliance assessment - SOC2 compliance

## Features

- Comprehensive SOC2 compliance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o soc2-check ./cmd
```

## Usage

### Basic Check

```bash
# Run SOC2 compliance check
soc2-check

# Verbose output
soc2-check --verbose

# Dry run mode
soc2-check --dry-run
```

### Export Reports

```bash
# Export as JSON
soc2-check --output report.json --format json

# Export as CSV
soc2-check --output report.csv --format csv

# Export as HTML
soc2-check --output report.html --format html
```

### Background Execution

```bash
# Run in background
soc2-check --background

# Check task status
soc2-check --task <task-id>

# List all tasks
soc2-check --list-tasks
```

### Configuration

```bash
# Use custom configuration
soc2-check --config config.json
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
=== SOC2 Trust Service Criteria compliance assessment Report ===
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
soc2-check

# Detailed report
soc2-check --output report.html --format html --verbose

# Background execution
soc2-check --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: SOC2 compliance Check
  run: |
    soc2-check --format json --output soc2-check-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: soc2-check-report
    path: soc2-check-report.json
```

## Version

1.0.0

## License

MIT
