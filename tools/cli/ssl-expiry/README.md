# ssl-expiry

SSL Certificate Expiry Monitor tracks SSL/TLS certificate expiration dates and alerts before expiry

## Features

- **Certificate Expiry**
- **Chain Validation**
- **Weak Ciphers**
- **Protocol Versions**
- **Certificate Transparency**
- **Multiple Output Formats**: JSON, YAML, text, and HTML reports
- **Background Mode**: Run long-running scans in background
- **Compliance Scoring**: Calculates overall compliance percentage
- **Detailed Reporting**: Comprehensive findings with remediation guidance
- **CI/CD Integration**: Easy integration with pipelines

## Installation

```bash
cd tools/cli/ssl-expiry
go build -o ssl-expiry ./cmd
```

## Usage

### Basic Scan

```bash
./ssl-expiry
```

### With Custom Configuration

```bash
./ssl-expiry --config ./config.yaml --verbose
```

### Generate HTML Report

```bash
./ssl-expiry --format html --output report.html
```

### Background Mode

```bash
./ssl-expiry --background
# Output: Job ID: abc123
```

### Verbose Output

```bash
./ssl-expiry --verbose --format text
```

## Configuration

Create a `config.yaml` file:

```yaml
ssl-expiry:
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
  "summary": "ssl-expiry: 4/5 checks passed (80.00%). 0 warnings, 1 failures.",
  "checks": [
    {
      "id": "CHK-001",
      "name": "Certificate Expiry",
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
name: Ssl Certificate Monitor
on: [push, pull_request]

jobs:
  compliance-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run ssl-expiry
        run: |
          ./tools/cli/ssl-expiry/ssl-expiry \
            --format json \
            --output ssl-expiry-report.json
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: ssl-expiry-report
          path: ssl-expiry-report.json
```

### GitLab CI

```yaml
ssl-expiry:
  stage: compliance
  script:
    - ./tools/cli/ssl-expiry/ssl-expiry --format json --output report.json
  artifacts:
    reports:
      compliance: report.json
```

### Jenkins

```groovy
stage('Ssl Certificate Monitor') {
  steps {
    sh './tools/cli/ssl-expiry/ssl-expiry --format json --output report.json'
    archiveArtifacts artifacts: 'report.json'
  }
}
```

## Exit Codes

- `0`: All checks passed (no failures)
- `1`: One or more checks failed

## Check Types

- **Certificate Expiry**
- **Chain Validation**
- **Weak Ciphers**
- **Protocol Versions**
- **Certificate Transparency**

## Examples

### Check Specific Controls

```bash
./ssl-expiry --config config.yaml
```

### Generate Audit Report

```bash
./ssl-expiry --format html --output audit-report.html --verbose
```

### Scheduled Compliance Scan

```bash
# Add to crontab for weekly scans
0 0 * * 0 /path/to/ssl-expiry --format json --output /reports/ssl-expiry-$(date +\%Y\%m\%d).json
```

### Integration with Monitoring

```bash
# Send results to monitoring system
./ssl-expiry --format json | jq '.compliance_score' | \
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
./ssl-expiry --verbose  # Check detailed error messages
```

## Contributing

This tool is part of the Compliance Toolkit. For issues or contributions:
- Report issues on GitHub
- Submit pull requests with tests
- Follow Go best practices

## License

Part of the Compliance Toolkit by Lowerplane.
