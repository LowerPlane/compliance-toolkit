# admin-access

Administrative access audit tool - Admin security

## Features

- Comprehensive Admin security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o admin-access ./cmd
```

## Usage

### Basic Check

```bash
# Run Admin security check
admin-access

# Verbose output
admin-access --verbose

# Dry run mode
admin-access --dry-run
```

### Export Reports

```bash
# Export as JSON
admin-access --output report.json --format json

# Export as CSV
admin-access --output report.csv --format csv

# Export as HTML
admin-access --output report.html --format html
```

### Background Execution

```bash
# Run in background
admin-access --background

# Check task status
admin-access --task <task-id>

# List all tasks
admin-access --list-tasks
```

### Configuration

```bash
# Use custom configuration
admin-access --config config.json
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
=== Administrative access audit tool Report ===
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
admin-access

# Detailed report
admin-access --output report.html --format html --verbose

# Background execution
admin-access --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Admin security Check
  run: |
    admin-access --format json --output admin-access-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: admin-access-report
    path: admin-access-report.json
```

## Version

1.0.0

## License

MIT
