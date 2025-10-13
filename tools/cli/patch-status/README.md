# patch-status

System patch and update status checker - Patch management

## Features

- Comprehensive Patch management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o patch-status ./cmd
```

## Usage

### Basic Check

```bash
# Run Patch management check
patch-status

# Verbose output
patch-status --verbose

# Dry run mode
patch-status --dry-run
```

### Export Reports

```bash
# Export as JSON
patch-status --output report.json --format json

# Export as CSV
patch-status --output report.csv --format csv

# Export as HTML
patch-status --output report.html --format html
```

### Background Execution

```bash
# Run in background
patch-status --background

# Check task status
patch-status --task <task-id>

# List all tasks
patch-status --list-tasks
```

### Configuration

```bash
# Use custom configuration
patch-status --config config.json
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
=== System patch and update status checker Report ===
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
patch-status

# Detailed report
patch-status --output report.html --format html --verbose

# Background execution
patch-status --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Patch management Check
  run: |
    patch-status --format json --output patch-status-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: patch-status-report
    path: patch-status-report.json
```

## Version

1.0.0

## License

MIT
