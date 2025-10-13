# risk-calculator

Risk Calculator performs risk assessments and calculates risk scores

## Features

- **Threat Assessment**
- **Vulnerability Assessment**
- **Impact Analysis**
- **Likelihood Rating**
- **Risk Matrix**
- **Multiple Output Formats**: JSON, YAML, text, and HTML reports
- **Background Mode**: Run long-running scans in background
- **Compliance Scoring**: Calculates overall compliance percentage
- **Detailed Reporting**: Comprehensive findings with remediation guidance
- **CI/CD Integration**: Easy integration with pipelines

## Installation

```bash
cd tools/cli/risk-calculator
go build -o risk-calculator ./cmd
```

## Usage

### Basic Scan

```bash
./risk-calculator
```

### With Custom Configuration

```bash
./risk-calculator --config ./config.yaml --verbose
```

### Generate HTML Report

```bash
./risk-calculator --format html --output report.html
```

### Background Mode

```bash
./risk-calculator --background
# Output: Job ID: abc123
```

### Verbose Output

```bash
./risk-calculator --verbose --format text
```

## Configuration

Create a `config.yaml` file:

```yaml
risk-calculator:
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
  "summary": "risk-calculator: 4/5 checks passed (80.00%). 0 warnings, 1 failures.",
  "checks": [
    {
      "id": "CHK-001",
      "name": "Threat Assessment",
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
name: Risk Assessment Tool
on: [push, pull_request]

jobs:
  compliance-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run risk-calculator
        run: |
          ./tools/cli/risk-calculator/risk-calculator \
            --format json \
            --output risk-calculator-report.json
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: risk-calculator-report
          path: risk-calculator-report.json
```

### GitLab CI

```yaml
risk-calculator:
  stage: compliance
  script:
    - ./tools/cli/risk-calculator/risk-calculator --format json --output report.json
  artifacts:
    reports:
      compliance: report.json
```

### Jenkins

```groovy
stage('Risk Assessment Tool') {
  steps {
    sh './tools/cli/risk-calculator/risk-calculator --format json --output report.json'
    archiveArtifacts artifacts: 'report.json'
  }
}
```

## Exit Codes

- `0`: All checks passed (no failures)
- `1`: One or more checks failed

## Check Types

- **Threat Assessment**
- **Vulnerability Assessment**
- **Impact Analysis**
- **Likelihood Rating**
- **Risk Matrix**

## Examples

### Check Specific Controls

```bash
./risk-calculator --config config.yaml
```

### Generate Audit Report

```bash
./risk-calculator --format html --output audit-report.html --verbose
```

### Scheduled Compliance Scan

```bash
# Add to crontab for weekly scans
0 0 * * 0 /path/to/risk-calculator --format json --output /reports/risk-calculator-$(date +\%Y\%m\%d).json
```

### Integration with Monitoring

```bash
# Send results to monitoring system
./risk-calculator --format json | jq '.compliance_score' | \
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
./risk-calculator --verbose  # Check detailed error messages
```

## Contributing

This tool is part of the Compliance Toolkit. For issues or contributions:
- Report issues on GitHub
- Submit pull requests with tests
- Follow Go best practices

## License

Part of the Compliance Toolkit by Lowerplane.
