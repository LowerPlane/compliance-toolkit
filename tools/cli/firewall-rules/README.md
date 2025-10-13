# firewall-rules

Firewall Rules Auditor analyzes firewall configurations for overly permissive rules

## Features

- **Ingress Rules**
- **Egress Rules**
- **Security Groups**
- **Network ACLs**
- **Rule Conflicts**
- **Multiple Output Formats**: JSON, YAML, text, and HTML reports
- **Background Mode**: Run long-running scans in background
- **Compliance Scoring**: Calculates overall compliance percentage
- **Detailed Reporting**: Comprehensive findings with remediation guidance
- **CI/CD Integration**: Easy integration with pipelines

## Installation

```bash
cd tools/cli/firewall-rules
go build -o firewall-rules ./cmd
```

## Usage

### Basic Scan

```bash
./firewall-rules
```

### With Custom Configuration

```bash
./firewall-rules --config ./config.yaml --verbose
```

### Generate HTML Report

```bash
./firewall-rules --format html --output report.html
```

### Background Mode

```bash
./firewall-rules --background
# Output: Job ID: abc123
```

### Verbose Output

```bash
./firewall-rules --verbose --format text
```

## Configuration

Create a `config.yaml` file:

```yaml
firewall-rules:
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
  "summary": "firewall-rules: 4/5 checks passed (80.00%). 0 warnings, 1 failures.",
  "checks": [
    {
      "id": "CHK-001",
      "name": "Ingress Rules",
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
name: Firewall Auditor
on: [push, pull_request]

jobs:
  compliance-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run firewall-rules
        run: |
          ./tools/cli/firewall-rules/firewall-rules \
            --format json \
            --output firewall-rules-report.json
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: firewall-rules-report
          path: firewall-rules-report.json
```

### GitLab CI

```yaml
firewall-rules:
  stage: compliance
  script:
    - ./tools/cli/firewall-rules/firewall-rules --format json --output report.json
  artifacts:
    reports:
      compliance: report.json
```

### Jenkins

```groovy
stage('Firewall Auditor') {
  steps {
    sh './tools/cli/firewall-rules/firewall-rules --format json --output report.json'
    archiveArtifacts artifacts: 'report.json'
  }
}
```

## Exit Codes

- `0`: All checks passed (no failures)
- `1`: One or more checks failed

## Check Types

- **Ingress Rules**
- **Egress Rules**
- **Security Groups**
- **Network ACLs**
- **Rule Conflicts**

## Examples

### Check Specific Controls

```bash
./firewall-rules --config config.yaml
```

### Generate Audit Report

```bash
./firewall-rules --format html --output audit-report.html --verbose
```

### Scheduled Compliance Scan

```bash
# Add to crontab for weekly scans
0 0 * * 0 /path/to/firewall-rules --format json --output /reports/firewall-rules-$(date +\%Y\%m\%d).json
```

### Integration with Monitoring

```bash
# Send results to monitoring system
./firewall-rules --format json | jq '.compliance_score' | \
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
./firewall-rules --verbose  # Check detailed error messages
```

## Contributing

This tool is part of the Compliance Toolkit. For issues or contributions:
- Report issues on GitHub
- Submit pull requests with tests
- Follow Go best practices

## License

Part of the Compliance Toolkit by Lowerplane.
