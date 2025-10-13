# data-classification

Data classification and labeling validator - Data governance

## Features

- Comprehensive Data governance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o data-classification ./cmd
```

## Usage

### Basic Check

```bash
# Run Data governance check
data-classification

# Verbose output
data-classification --verbose

# Dry run mode
data-classification --dry-run
```

### Export Reports

```bash
# Export as JSON
data-classification --output report.json --format json

# Export as CSV
data-classification --output report.csv --format csv

# Export as HTML
data-classification --output report.html --format html
```

### Background Execution

```bash
# Run in background
data-classification --background

# Check task status
data-classification --task <task-id>

# List all tasks
data-classification --list-tasks
```

### Configuration

```bash
# Use custom configuration
data-classification --config config.json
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
=== Data classification and labeling validator Report ===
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
data-classification

# Detailed report
data-classification --output report.html --format html --verbose

# Background execution
data-classification --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Data governance Check
  run: |
    data-classification --format json --output data-classification-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: data-classification-report
    path: data-classification-report.json
```

## Version

1.0.0

## License

MIT
