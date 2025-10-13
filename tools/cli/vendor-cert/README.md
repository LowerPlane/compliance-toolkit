# vendor-cert

Vendor Certification Tracker monitors third-party vendor security certifications and assessments

## Features

- **SOC 2 Reports**
- **ISO Certificates**
- **PCI Compliance**
- **HIPAA BAAs**
- **Security Questionnaires**
- **Multiple Output Formats**: JSON, YAML, text, and HTML reports
- **Background Mode**: Run long-running scans in background
- **Compliance Scoring**: Calculates overall compliance percentage
- **Detailed Reporting**: Comprehensive findings with remediation guidance
- **CI/CD Integration**: Easy integration with pipelines

## Installation

```bash
cd tools/cli/vendor-cert
go build -o vendor-cert ./cmd
```

## Usage

### Basic Scan

```bash
./vendor-cert
```

### With Custom Configuration

```bash
./vendor-cert --config ./config.yaml --verbose
```

### Generate HTML Report

```bash
./vendor-cert --format html --output report.html
```

### Background Mode

```bash
./vendor-cert --background
# Output: Job ID: abc123
```

### Verbose Output

```bash
./vendor-cert --verbose --format text
```

## Configuration

Create a `config.yaml` file:

```yaml
vendor-cert:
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
  "summary": "vendor-cert: 4/5 checks passed (80.00%). 0 warnings, 1 failures.",
  "checks": [
    {
      "id": "CHK-001",
      "name": "SOC 2 Reports",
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
name: Vendor Certification Tracker
on: [push, pull_request]

jobs:
  compliance-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run vendor-cert
        run: |
          ./tools/cli/vendor-cert/vendor-cert \
            --format json \
            --output vendor-cert-report.json
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: vendor-cert-report
          path: vendor-cert-report.json
```

### GitLab CI

```yaml
vendor-cert:
  stage: compliance
  script:
    - ./tools/cli/vendor-cert/vendor-cert --format json --output report.json
  artifacts:
    reports:
      compliance: report.json
```

### Jenkins

```groovy
stage('Vendor Certification Tracker') {
  steps {
    sh './tools/cli/vendor-cert/vendor-cert --format json --output report.json'
    archiveArtifacts artifacts: 'report.json'
  }
}
```

## Exit Codes

- `0`: All checks passed (no failures)
- `1`: One or more checks failed

## Check Types

- **SOC 2 Reports**
- **ISO Certificates**
- **PCI Compliance**
- **HIPAA BAAs**
- **Security Questionnaires**

## Examples

### Check Specific Controls

```bash
./vendor-cert --config config.yaml
```

### Generate Audit Report

```bash
./vendor-cert --format html --output audit-report.html --verbose
```

### Scheduled Compliance Scan

```bash
# Add to crontab for weekly scans
0 0 * * 0 /path/to/vendor-cert --format json --output /reports/vendor-cert-$(date +\%Y\%m\%d).json
```

### Integration with Monitoring

```bash
# Send results to monitoring system
./vendor-cert --format json | jq '.compliance_score' | \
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
./vendor-cert --verbose  # Check detailed error messages
```

## Contributing

This tool is part of the Compliance Toolkit. For issues or contributions:
- Report issues on GitHub
- Submit pull requests with tests
- Follow Go best practices

## License

Part of the Compliance Toolkit by Lowerplane.
