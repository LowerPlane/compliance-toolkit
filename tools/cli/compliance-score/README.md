# compliance-score

Overall compliance score calculator - Compliance metrics

## Features

- Comprehensive Compliance metrics checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o compliance-score ./cmd
```

## Usage

### Basic Check

```bash
# Run Compliance metrics check
compliance-score

# Verbose output
compliance-score --verbose

# Dry run mode
compliance-score --dry-run
```

### Export Reports

```bash
# Export as JSON
compliance-score --output report.json --format json

# Export as CSV
compliance-score --output report.csv --format csv

# Export as HTML
compliance-score --output report.html --format html
```

### Background Execution

```bash
# Run in background
compliance-score --background

# Check task status
compliance-score --task <task-id>

# List all tasks
compliance-score --list-tasks
```

### Configuration

```bash
# Use custom configuration
compliance-score --config config.json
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
=== Overall compliance score calculator Report ===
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
compliance-score

# Detailed report
compliance-score --output report.html --format html --verbose

# Background execution
compliance-score --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Compliance metrics Check
  run: |
    compliance-score --format json --output compliance-score-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: compliance-score-report
    path: compliance-score-report.json
```

## Version

1.0.0

## License

MIT
