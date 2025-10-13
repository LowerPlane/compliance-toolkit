# network-scan

Network security scanner and port analyzer - Network security

## Features

- Comprehensive Network security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o network-scan ./cmd
```

## Usage

### Basic Check

```bash
# Run Network security check
network-scan

# Verbose output
network-scan --verbose

# Dry run mode
network-scan --dry-run
```

### Export Reports

```bash
# Export as JSON
network-scan --output report.json --format json

# Export as CSV
network-scan --output report.csv --format csv

# Export as HTML
network-scan --output report.html --format html
```

### Background Execution

```bash
# Run in background
network-scan --background

# Check task status
network-scan --task <task-id>

# List all tasks
network-scan --list-tasks
```

### Configuration

```bash
# Use custom configuration
network-scan --config config.json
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
=== Network security scanner and port analyzer Report ===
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
network-scan

# Detailed report
network-scan --output report.html --format html --verbose

# Background execution
network-scan --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Network security Check
  run: |
    network-scan --format json --output network-scan-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: network-scan-report
    path: network-scan-report.json
```

## Version

1.0.0

## License

MIT
