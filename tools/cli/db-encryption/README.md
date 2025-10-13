# db-encryption

Database encryption configuration checker - Database security

## Features

- Comprehensive Database security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o db-encryption ./cmd
```

## Usage

### Basic Check

```bash
# Run Database security check
db-encryption

# Verbose output
db-encryption --verbose

# Dry run mode
db-encryption --dry-run
```

### Export Reports

```bash
# Export as JSON
db-encryption --output report.json --format json

# Export as CSV
db-encryption --output report.csv --format csv

# Export as HTML
db-encryption --output report.html --format html
```

### Background Execution

```bash
# Run in background
db-encryption --background

# Check task status
db-encryption --task <task-id>

# List all tasks
db-encryption --list-tasks
```

### Configuration

```bash
# Use custom configuration
db-encryption --config config.json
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
=== Database encryption configuration checker Report ===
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
db-encryption

# Detailed report
db-encryption --output report.html --format html --verbose

# Background execution
db-encryption --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Database security Check
  run: |
    db-encryption --format json --output db-encryption-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: db-encryption-report
    path: db-encryption-report.json
```

## Version

1.0.0

## License

MIT
