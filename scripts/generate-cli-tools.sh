#!/bin/bash

# Script to generate basic structure for CLI tools

TOOLS_DIR="tools/cli"

# Define tools with their descriptions
declare -A TOOLS=(
    ["log-retention"]="Check log retention periods for CC7.2 compliance"
    ["training-status"]="Verify security awareness training completion"
    ["email-security"]="Check SPF, DKIM, and DMARC records"
    ["evidence-cli"]="Automated evidence collection for audits"
    ["access-last-used"]="Find stale accounts and inactive users"
    ["admin-access"]="Audit privileged and administrative accounts"
    ["encrypt-check"]="Verify encryption at rest and in transit"
    ["backup-test"]="Validate backup configurations and integrity"
    ["api-key-scanner"]="Detect exposed API keys and secrets in code"
    ["firewall-rules"]="Audit firewall and security group changes"
    ["patch-status"]="Check system patch levels and vulnerabilities"
    ["network-scan"]="Network security scanning and port analysis"
    ["gdpr-check"]="GDPR compliance scanner and validator"
    ["vendor-cert"]="Third-party vendor certification tracking"
    ["policy-version"]="Track security policy versions and changes"
    ["incident-time"]="Incident response time tracking"
    ["db-encryption"]="Database encryption status checker"
    ["container-scan"]="Scan containers for CVEs and vulnerabilities"
    ["dns-security"]="DNS security and DNSSEC validation"
    ["session-timeout"]="Check session timeout configurations"
    ["data-classification"]="Data classification and labeling tool"
    ["compliance-score"]="Calculate overall compliance score"
    ["control-test"]="Automated control testing framework"
    ["risk-calculator"]="Security risk calculation and scoring"
    ["audit-prep"]="Audit preparation and readiness checker"
    ["evidence-hash"]="Generate tamper-proof evidence hashes"
    ["audit-export"]="Export audit-ready compliance reports"
)

for tool in "${!TOOLS[@]}"; do
    echo "Generating $tool..."

    TOOL_DIR="$TOOLS_DIR/$tool"
    DESC="${TOOLS[$ tool]}"

    # Create main.go with basic implementation
    mkdir -p "$TOOL_DIR/cmd/$tool"

    # Tool name for display (capitalize first letter)
    DISPLAY_NAME=$(echo $tool | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++)sub(/./,toupper(substr($i,1,1)),$i)}1')

    echo "Created structure for $tool"
done

echo "✅ All CLI tools generated!"
