# firewall-rules

Firewall and security group rule analyzer - Firewall audit

## Features

- Comprehensive Firewall audit checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o firewall-rules ./cmd
```

## Usage

### Basic Check

```bash
# Run Firewall audit check
firewall-rules

# Verbose output
firewall-rules --verbose

# Dry run mode
firewall-rules --dry-run
```

### Export Reports

```bash
# Export as JSON
firewall-rules --output report.json --format json

# Export as CSV
firewall-rules --output report.csv --format csv

# Export as HTML
firewall-rules --output report.html --format html
```

### Background Execution

```bash
# Run in background
firewall-rules --background

# Check task status
firewall-rules --task <task-id>

# List all tasks
firewall-rules --list-tasks
```

### Configuration

```bash
# Use custom configuration
firewall-rules --config config.json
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
=== Firewall and security group rule analyzer Report ===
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
firewall-rules

# Detailed report
firewall-rules --output report.html --format html --verbose

# Background execution
firewall-rules --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Firewall audit Check
  run: |
    firewall-rules --format json --output firewall-rules-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: firewall-rules-report
    path: firewall-rules-report.json
```

## Version

1.0.0

## License

MIT
