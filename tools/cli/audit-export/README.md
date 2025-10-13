# audit-export

Audit log exporter and archiver - Audit export

## Features

- Comprehensive Audit export checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o audit-export ./cmd
```

## Usage

### Basic Check

```bash
# Run Audit export check
audit-export

# Verbose output
audit-export --verbose

# Dry run mode
audit-export --dry-run
```

### Export Reports

```bash
# Export as JSON
audit-export --output report.json --format json

# Export as CSV
audit-export --output report.csv --format csv

# Export as HTML
audit-export --output report.html --format html
```

### Background Execution

```bash
# Run in background
audit-export --background

# Check task status
audit-export --task <task-id>

# List all tasks
audit-export --list-tasks
```

### Configuration

```bash
# Use custom configuration
audit-export --config config.json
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
=== Audit log exporter and archiver Report ===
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
audit-export

# Detailed report
audit-export --output report.html --format html --verbose

# Background execution
audit-export --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Audit export Check
  run: |
    audit-export --format json --output audit-export-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: audit-export-report
    path: audit-export-report.json
```

## Version

1.0.0

## License

MIT
