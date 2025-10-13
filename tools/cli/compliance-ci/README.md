# compliance-ci

CI-CD pipeline compliance validator - CI-CD compliance

## Features

- Comprehensive CI-CD compliance checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o compliance-ci ./cmd
```

## Usage

### Basic Check

```bash
# Run CI-CD compliance check
compliance-ci

# Verbose output
compliance-ci --verbose

# Dry run mode
compliance-ci --dry-run
```

### Export Reports

```bash
# Export as JSON
compliance-ci --output report.json --format json

# Export as CSV
compliance-ci --output report.csv --format csv

# Export as HTML
compliance-ci --output report.html --format html
```

### Background Execution

```bash
# Run in background
compliance-ci --background

# Check task status
compliance-ci --task <task-id>

# List all tasks
compliance-ci --list-tasks
```

### Configuration

```bash
# Use custom configuration
compliance-ci --config config.json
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
=== CI-CD pipeline compliance validator Report ===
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
compliance-ci

# Detailed report
compliance-ci --output report.html --format html --verbose

# Background execution
compliance-ci --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: CI-CD compliance Check
  run: |
    compliance-ci --format json --output compliance-ci-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: compliance-ci-report
    path: compliance-ci-report.json
```

## Version

1.0.0

## License

MIT
