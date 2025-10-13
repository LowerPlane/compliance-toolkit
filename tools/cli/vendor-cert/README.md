# vendor-cert

Third-party vendor certification validator - Vendor management

## Features

- Comprehensive Vendor management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o vendor-cert ./cmd
```

## Usage

### Basic Check

```bash
# Run Vendor management check
vendor-cert

# Verbose output
vendor-cert --verbose

# Dry run mode
vendor-cert --dry-run
```

### Export Reports

```bash
# Export as JSON
vendor-cert --output report.json --format json

# Export as CSV
vendor-cert --output report.csv --format csv

# Export as HTML
vendor-cert --output report.html --format html
```

### Background Execution

```bash
# Run in background
vendor-cert --background

# Check task status
vendor-cert --task <task-id>

# List all tasks
vendor-cert --list-tasks
```

### Configuration

```bash
# Use custom configuration
vendor-cert --config config.json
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
=== Third-party vendor certification validator Report ===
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
vendor-cert

# Detailed report
vendor-cert --output report.html --format html --verbose

# Background execution
vendor-cert --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Vendor management Check
  run: |
    vendor-cert --format json --output vendor-cert-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: vendor-cert-report
    path: vendor-cert-report.json
```

## Version

1.0.0

## License

MIT
