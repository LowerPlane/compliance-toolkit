# session-timeout

Session timeout policy checker - Session management

## Features

- Comprehensive Session management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o session-timeout ./cmd
```

## Usage

### Basic Check

```bash
# Run Session management check
session-timeout

# Verbose output
session-timeout --verbose

# Dry run mode
session-timeout --dry-run
```

### Export Reports

```bash
# Export as JSON
session-timeout --output report.json --format json

# Export as CSV
session-timeout --output report.csv --format csv

# Export as HTML
session-timeout --output report.html --format html
```

### Background Execution

```bash
# Run in background
session-timeout --background

# Check task status
session-timeout --task <task-id>

# List all tasks
session-timeout --list-tasks
```

### Configuration

```bash
# Use custom configuration
session-timeout --config config.json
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
=== Session timeout policy checker Report ===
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
session-timeout

# Detailed report
session-timeout --output report.html --format html --verbose

# Background execution
session-timeout --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Session management Check
  run: |
    session-timeout --format json --output session-timeout-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: session-timeout-report
    path: session-timeout-report.json
```

## Version

1.0.0

## License

MIT
