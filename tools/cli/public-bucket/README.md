# public-bucket

Public S3 bucket and storage scanner - Bucket security

## Features

- Comprehensive Bucket security checks
- Background task execution
- Multiple export formats (JSON, CSV, HTML)
- Detailed compliance reporting
- Evidence validation
- Remediation recommendations

## Installation

```bash
go build -o public-bucket ./cmd
```

## Usage

### Basic Check

```bash
# Run Bucket security check
public-bucket

# Verbose output
public-bucket --verbose

# Dry run mode
public-bucket --dry-run
```

### Export Reports

```bash
# Export as JSON
public-bucket --output report.json --format json

# Export as CSV
public-bucket --output report.csv --format csv

# Export as HTML
public-bucket --output report.html --format html
```

### Background Execution

```bash
# Run in background
public-bucket --background

# Check task status
public-bucket --task <task-id>

# List all tasks
public-bucket --list-tasks
```

### Configuration

```bash
# Use custom configuration
public-bucket --config config.json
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
=== Public S3 bucket and storage scanner Report ===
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
public-bucket

# Detailed report
public-bucket --output report.html --format html --verbose

# Background execution
public-bucket --background --output report.json --format json
```

## CI/CD Integration

```yaml
# .github/workflows/compliance.yml
- name: Bucket security Check
  run: |
    public-bucket --format json --output public-bucket-report.json

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: public-bucket-report
    path: public-bucket-report.json
```

## Version

1.0.0

## License

MIT
