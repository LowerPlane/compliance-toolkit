# evidence-cli

Compliance evidence collection and management - Evidence management

## Features

- Comprehensive Evidence management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o evidence-cli ./cmd
```

## Usage

### Basic Check

```bash
# Run Evidence management check
evidence-cli

# Verbose output
evidence-cli --verbose

# Dry run mode
evidence-cli --dry-run
```

### Export Reports

```bash
# Export as JSON
evidence-cli --output report.json --format json

# Export as CSV
evidence-cli --output report.csv --format csv

# Export as HTML
evidence-cli --output report.html --format html
```

### Background Execution

```bash
# Run in background
evidence-cli --background

# Check task status
evidence-cli --task <task-id>

# List all tasks
evidence-cli --list-tasks
```

### Configuration

```bash
# Use custom configuration
evidence-cli --config config.json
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
=== Compliance evidence collection and management Report ===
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
evidence-cli

# Detailed report
evidence-cli --output report.html --format html --verbose

# Background execution
evidence-cli --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Evidence management Check
  run: |
    evidence-cli --format json --output evidence-cli-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: evidence-cli-report
    path: evidence-cli-report.json
```

## Version

1.0.0

## License

MIT
