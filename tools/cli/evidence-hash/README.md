# evidence-hash

Evidence integrity hash generator - Evidence integrity

## Features

- Comprehensive Evidence integrity checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o evidence-hash ./cmd
```

## Usage

### Basic Check

```bash
# Run Evidence integrity check
evidence-hash

# Verbose output
evidence-hash --verbose

# Dry run mode
evidence-hash --dry-run
```

### Export Reports

```bash
# Export as JSON
evidence-hash --output report.json --format json

# Export as CSV
evidence-hash --output report.csv --format csv

# Export as HTML
evidence-hash --output report.html --format html
```

### Background Execution

```bash
# Run in background
evidence-hash --background

# Check task status
evidence-hash --task <task-id>

# List all tasks
evidence-hash --list-tasks
```

### Configuration

```bash
# Use custom configuration
evidence-hash --config config.json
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
=== Evidence integrity hash generator Report ===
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
evidence-hash

# Detailed report
evidence-hash --output report.html --format html --verbose

# Background execution
evidence-hash --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Evidence integrity Check
  run: |
    evidence-hash --format json --output evidence-hash-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: evidence-hash-report
    path: evidence-hash-report.json
```

## Version

1.0.0

## License

MIT
