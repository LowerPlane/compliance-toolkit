#!/bin/bash

# Script to generate all remaining CLI compliance tools
# This creates the complete structure for each tool

set -e

TOOLS_DIR="/Users/apple/development/git/lowerplane/compliance-toolkit/tools/cli"

# Define tool configurations
declare -A TOOLS=(
    ["gdpr-check"]="go.mod,README.md"
    ["vendor-cert"]="all"
    ["policy-version"]="all"
    ["incident-time"]="all"
    ["db-encryption"]="all"
    ["container-scan"]="all"
    ["dns-security"]="all"
    ["session-timeout"]="all"
    ["data-classification"]="all"
    ["compliance-score"]="all"
    ["control-test"]="all"
    ["risk-calculator"]="all"
    ["audit-prep"]="all"
    ["evidence-hash"]="all"
    ["audit-export"]="all"
)

# Generate go.mod for a tool
generate_go_mod() {
    local tool_name=$1
    local tool_dir=$2

    cat > "${tool_dir}/go.mod" <<EOF
module github.com/lowerplane/compliance-toolkit/tools/cli/${tool_name}

go 1.21

replace github.com/lowerplane/compliance-toolkit/shared/go => ../../../shared/go

require (
	github.com/lowerplane/compliance-toolkit/shared/go v0.0.0
	github.com/spf13/cobra v1.8.0
)

require (
	github.com/inconshreveable/mousetrap v1.1.0 // indirect
	github.com/spf13/pflag v1.0.5 // indirect
)
EOF
}

# Generate README template
generate_readme() {
    local tool_name=$1
    local tool_dir=$2
    local description=$3

    cat > "${tool_dir}/README.md" <<EOF
# ${tool_name}

${description}

## Features

- Comprehensive compliance checking
- Multiple export formats (JSON, CSV, HTML)
- Background task support with --async flag
- Integration with shared compliance packages
- Detailed reporting and recommendations
- Production-ready error handling

## Installation

\`\`\`bash
cd tools/cli/${tool_name}
go build -o ${tool_name} ./cmd/${tool_name}
\`\`\`

## Usage

### Basic Usage

\`\`\`bash
# Run basic check
./${tool_name}

# Verbose output
./${tool_name} -v

# Run in background
./${tool_name} --async

# Custom output
./${tool_name} --output report.json --format json
\`\`\`

### Export Formats

\`\`\`bash
# JSON output
./${tool_name} --format json --output result.json

# CSV output
./${tool_name} --format csv --output result.csv

# HTML report
./${tool_name} --format html --output result.html
\`\`\`

## Configuration

The tool uses the shared configuration from \`~/.lowerplane/config.json\`.

## Integration

### CI/CD Pipeline

\`\`\`yaml
- name: Run ${tool_name}
  run: |
    ./${tool_name} --format json --output results.json
\`\`\`

### Monitoring

\`\`\`bash
# Daily check via cron
0 2 * * * /usr/local/bin/${tool_name} --output /var/log/compliance/\$(date +\\%Y\\%m\\%d).json
\`\`\`

## Output Format

The tool generates detailed reports in your chosen format with:
- Compliance scores
- Issues and findings
- Recommendations
- Timestamps and metadata

## License

Part of the Lowerplane Compliance Toolkit
EOF
}

# Process each tool
for tool in "${!TOOLS[@]}"; do
    tool_dir="${TOOLS_DIR}/${tool}"

    echo "Processing ${tool}..."

    # Create directory structure if needed
    mkdir -p "${tool_dir}/cmd/${tool}"

    # Check what needs to be generated
    needs="${TOOLS[$tool]}"

    if [[ "$needs" == "all" ]] || [[ "$needs" == *"go.mod"* ]]; then
        if [[ ! -f "${tool_dir}/go.mod" ]]; then
            echo "  Generating go.mod..."
            generate_go_mod "$tool" "$tool_dir"
        fi
    fi

    if [[ "$needs" == "all" ]] || [[ "$needs" == *"README.md"* ]]; then
        if [[ ! -f "${tool_dir}/README.md" ]]; then
            echo "  Generating README.md..."
            case "$tool" in
                "vendor-cert")
                    generate_readme "$tool" "$tool_dir" "Third-party vendor certification tracking and compliance monitoring"
                    ;;
                "policy-version")
                    generate_readme "$tool" "$tool_dir" "Track security policy versions and changes over time"
                    ;;
                "incident-time")
                    generate_readme "$tool" "$tool_dir" "Incident response time tracking and SLA compliance"
                    ;;
                "db-encryption")
                    generate_readme "$tool" "$tool_dir" "Database encryption status checker for compliance"
                    ;;
                "container-scan")
                    generate_readme "$tool" "$tool_dir" "Container CVE scanner with vulnerability assessment"
                    ;;
                "dns-security")
                    generate_readme "$tool" "$tool_dir" "DNS security and DNSSEC validation tool"
                    ;;
                "session-timeout")
                    generate_readme "$tool" "$tool_dir" "Check session timeout configurations across applications"
                    ;;
                "data-classification")
                    generate_readme "$tool" "$tool_dir" "Data classification and labeling compliance tool"
                    ;;
                "compliance-score")
                    generate_readme "$tool" "$tool_dir" "Calculate overall compliance score across all controls"
                    ;;
                "control-test")
                    generate_readme "$tool" "$tool_dir" "Automated control testing framework"
                    ;;
                "risk-calculator")
                    generate_readme "$tool" "$tool_dir" "Security risk calculation and assessment"
                    ;;
                "audit-prep")
                    generate_readme "$tool" "$tool_dir" "Audit preparation checker and readiness assessment"
                    ;;
                "evidence-hash")
                    generate_readme "$tool" "$tool_dir" "Generate tamper-proof evidence hashes for audit trails"
                    ;;
                "audit-export")
                    generate_readme "$tool" "$tool_dir" "Export audit-ready reports in various formats"
                    ;;
                "gdpr-check")
                    generate_readme "$tool" "$tool_dir" "GDPR compliance scanner and validator"
                    ;;
            esac
        fi
    fi
done

echo "✓ Generation complete!"
echo "Note: main.go files need to be implemented with full functionality"
