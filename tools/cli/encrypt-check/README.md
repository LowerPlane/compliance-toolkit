# encrypt-check

Encryption configuration validator - Encryption compliance

## Features

- Comprehensive Encryption compliance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o encrypt-check ./cmd
```

## Usage

### Basic Check

```bash
# Run Encryption compliance check
encrypt-check

# Verbose output
encrypt-check --verbose

# Dry run mode
encrypt-check --dry-run
```

### Export Reports

```bash
# Export as JSON
encrypt-check --output report.json --format json

# Export as CSV
encrypt-check --output report.csv --format csv

# Export as HTML
encrypt-check --output report.html --format html
```

### Background Execution

```bash
# Run in background
encrypt-check --background

# Check task status
encrypt-check --task <task-id>

# List all tasks
encrypt-check --list-tasks
```

### Configuration

```bash
# Use custom configuration
encrypt-check --config config.json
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
=== Encryption configuration validator Report ===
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
encrypt-check

# Detailed report
encrypt-check --output report.html --format html --verbose

# Background execution
encrypt-check --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Encryption compliance Check
  run: |
    encrypt-check --format json --output encrypt-check-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: encrypt-check-report
    path: encrypt-check-report.json
```

## Version

1.0.0

## License

MIT
