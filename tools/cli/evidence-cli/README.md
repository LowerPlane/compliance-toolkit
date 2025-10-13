# evidence-cli

Evidence CLI collects and organizes compliance evidence for audits and assessments

## Features

- **Policy Documents**
- **System Screenshots**
- **Configuration Files**
- **Log Exports**
- **Attestations**
- **Multiple Output Formats**: JSON, YAML, text, and HTML reports
- **Background Mode**: Run long-running scans in background
- **Compliance Scoring**: Calculates overall compliance percentage
- **Detailed Reporting**: Comprehensive findings with remediation guidance
- **CI/CD Integration**: Easy integration with pipelines

## Installation

```bash
cd tools/cli/evidence-cli
go build -o evidence-cli ./cmd
```

## Usage

### Basic Scan

```bash
./evidence-cli
```

### With Custom Configuration

```bash
./evidence-cli --config ./config.yaml --verbose
```

### Generate HTML Report

```bash
./evidence-cli --format html --output report.html
```

### Background Mode

```bash
./evidence-cli --background
# Output: Job ID: abc123
```

### Verbose Output

```bash
./evidence-cli --verbose --format text
```

## Configuration

Create a `config.yaml` file:

```yaml
evidence-cli:
  checks:
    - all
  thresholds:
    minimum_score: 95.0
  scan_options:
    deep_scan: true
    timeout: 300

integrations:
  aws_account_id: "123456789012"
  github_org: "your-org"
```

## Output Format

### JSON Output

```json
{
  "timestamp": "2025-10-13T10:00:00Z",
  "tool_version": "1.0.0",
  "total_checks": 5,
  "passed_checks": 4,
  "failed_checks": 1,
  "warning_checks": 0,
  "compliance_score": 80.0,
  "summary": "evidence-cli: 4/5 checks passed (80.00%). 0 warnings, 1 failures.",
  "checks": [
    {
      "id": "CHK-001",
      "name": "Policy Documents",
      "status": "passed",
      "passed": true,
      "description": "Check passed successfully"
    }
  ]
}
```

## CI/CD Integration

### GitHub Actions

```yaml
name: Evidence Collection Tool
on: [push, pull_request]

jobs:
  compliance-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run evidence-cli
        run: |
          ./tools/cli/evidence-cli/evidence-cli \
            --format json \
            --output evidence-cli-report.json
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: evidence-cli-report
          path: evidence-cli-report.json
```

### GitLab CI

```yaml
evidence-cli:
  stage: compliance
  script:
    - ./tools/cli/evidence-cli/evidence-cli --format json --output report.json
  artifacts:
    reports:
      compliance: report.json
```

### Jenkins

```groovy
stage('Evidence Collection Tool') {
  steps {
    sh './tools/cli/evidence-cli/evidence-cli --format json --output report.json'
    archiveArtifacts artifacts: 'report.json'
  }
}
```

## Exit Codes

- `0`: All checks passed (no failures)
- `1`: One or more checks failed

## Check Types

- **Policy Documents**
- **System Screenshots**
- **Configuration Files**
- **Log Exports**
- **Attestations**

## Examples

### Check Specific Controls

```bash
./evidence-cli --config config.yaml
```

### Generate Audit Report

```bash
./evidence-cli --format html --output audit-report.html --verbose
```

### Scheduled Compliance Scan

```bash
# Add to crontab for weekly scans
0 0 * * 0 /path/to/evidence-cli --format json --output /reports/evidence-cli-$(date +\%Y\%m\%d).json
```

### Integration with Monitoring

```bash
# Send results to monitoring system
./evidence-cli --format json | jq '.compliance_score' | \
  curl -X POST -d @- https://monitoring.example.com/metrics
```

## Troubleshooting

### Common Issues

**Authentication Errors**
```bash
# Configure credentials
export AWS_PROFILE=compliance
export GITHUB_TOKEN=your_token
```

**Timeout Issues**
```bash
# Increase timeout in config
echo "timeout: 600" >> config.yaml
```

**Permission Issues**
```bash
# Ensure proper IAM/RBAC permissions
./evidence-cli --verbose  # Check detailed error messages
```

## Contributing

This tool is part of the Compliance Toolkit. For issues or contributions:
- Report issues on GitHub
- Submit pull requests with tests
- Follow Go best practices

## License

Part of the Compliance Toolkit by Lowerplane.
