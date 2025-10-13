# policy-version

Security policy version control tracker - Policy management

## Features

- Comprehensive Policy management checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o policy-version ./cmd
```

## Usage

### Basic Check

```bash
# Run Policy management check
policy-version

# Verbose output
policy-version --verbose

# Dry run mode
policy-version --dry-run
```

### Export Reports

```bash
# Export as JSON
policy-version --output report.json --format json

# Export as CSV
policy-version --output report.csv --format csv

# Export as HTML
policy-version --output report.html --format html
```

### Background Execution

```bash
# Run in background
policy-version --background

# Check task status
policy-version --task <task-id>

# List all tasks
policy-version --list-tasks
```

### Configuration

```bash
# Use custom configuration
policy-version --config config.json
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
=== Security policy version control tracker Report ===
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
policy-version

# Detailed report
policy-version --output report.html --format html --verbose

# Background execution
policy-version --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Policy management Check
  run: |
    policy-version --format json --output policy-version-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: policy-version-report
    path: policy-version-report.json
```

## Version

1.0.0

## License

MIT
