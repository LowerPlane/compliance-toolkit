# password-policy

Password policy enforcement checker - Password security

## Features

- Comprehensive Password security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o password-policy ./cmd
```

## Usage

### Basic Check

```bash
# Run Password security check
password-policy

# Verbose output
password-policy --verbose

# Dry run mode
password-policy --dry-run
```

### Export Reports

```bash
# Export as JSON
password-policy --output report.json --format json

# Export as CSV
password-policy --output report.csv --format csv

# Export as HTML
password-policy --output report.html --format html
```

### Background Execution

```bash
# Run in background
password-policy --background

# Check task status
password-policy --task <task-id>

# List all tasks
password-policy --list-tasks
```

### Configuration

```bash
# Use custom configuration
password-policy --config config.json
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
=== Password policy enforcement checker Report ===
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
password-policy

# Detailed report
password-policy --output report.html --format html --verbose

# Background execution
password-policy --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Password security Check
  run: |
    password-policy --format json --output password-policy-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: password-policy-report
    path: password-policy-report.json
```

## Version

1.0.0

## License

MIT
