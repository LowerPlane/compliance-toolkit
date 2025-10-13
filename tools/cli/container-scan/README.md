# container-scan

Container security and vulnerability scanner - Container security

## Features

- Comprehensive Container security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o container-scan ./cmd
```

## Usage

### Basic Check

```bash
# Run Container security check
container-scan

# Verbose output
container-scan --verbose

# Dry run mode
container-scan --dry-run
```

### Export Reports

```bash
# Export as JSON
container-scan --output report.json --format json

# Export as CSV
container-scan --output report.csv --format csv

# Export as HTML
container-scan --output report.html --format html
```

### Background Execution

```bash
# Run in background
container-scan --background

# Check task status
container-scan --task <task-id>

# List all tasks
container-scan --list-tasks
```

### Configuration

```bash
# Use custom configuration
container-scan --config config.json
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
=== Container security and vulnerability scanner Report ===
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
container-scan

# Detailed report
container-scan --output report.html --format html --verbose

# Background execution
container-scan --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Container security Check
  run: |
    container-scan --format json --output container-scan-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: container-scan-report
    path: container-scan-report.json
```

## Version

1.0.0

## License

MIT
