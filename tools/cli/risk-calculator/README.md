# risk-calculator

Risk score and impact calculator - Risk assessment

## Features

- Comprehensive Risk assessment checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o risk-calculator ./cmd
```

## Usage

### Basic Check

```bash
# Run Risk assessment check
risk-calculator

# Verbose output
risk-calculator --verbose

# Dry run mode
risk-calculator --dry-run
```

### Export Reports

```bash
# Export as JSON
risk-calculator --output report.json --format json

# Export as CSV
risk-calculator --output report.csv --format csv

# Export as HTML
risk-calculator --output report.html --format html
```

### Background Execution

```bash
# Run in background
risk-calculator --background

# Check task status
risk-calculator --task <task-id>

# List all tasks
risk-calculator --list-tasks
```

### Configuration

```bash
# Use custom configuration
risk-calculator --config config.json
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
=== Risk score and impact calculator Report ===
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
risk-calculator

# Detailed report
risk-calculator --output report.html --format html --verbose

# Background execution
risk-calculator --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Risk assessment Check
  run: |
    risk-calculator --format json --output risk-calculator-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: risk-calculator-report
    path: risk-calculator-report.json
```

## Version

1.0.0

## License

MIT
