#!/bin/bash

# LowerPlane Compliance Toolkit - Build All CLI Tools
# This script builds all 33 CLI tools written in Go

set -e

echo "🔨 Building LowerPlane Compliance Toolkit CLI Tools..."
echo "========================================================"
echo ""

# Create bin directory
mkdir -p bin

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

TOTAL=0
SUCCESS=0
FAILED=0

# Function to build a tool
build_tool() {
    local tool=$1
    local tool_path="tools/cli/$tool"

    if [ ! -d "$tool_path" ]; then
        echo -e "${RED}❌ $tool - Directory not found${NC}"
        ((FAILED++))
        return 1
    fi

    if [ ! -f "$tool_path/cmd/main.go" ]; then
        echo -e "${RED}❌ $tool - cmd/main.go not found${NC}"
        ((FAILED++))
        return 1
    fi

    echo -n "Building $tool... "
    ((TOTAL++))

    if cd "$tool_path" && go build -o "../../../bin/$tool" "./cmd" 2>/dev/null; then
        echo -e "${GREEN}✓${NC}"
        ((SUCCESS++))
        cd - > /dev/null
        return 0
    else
        echo -e "${RED}✗${NC}"
        ((FAILED++))
        cd - > /dev/null
        return 1
    fi
}

# List of all CLI tools
TOOLS=(
    "soc2-check"
    "mfa-status"
    "public-bucket"
    "compliance-ci"
    "password-policy"
    "ssl-expiry"
    "log-retention"
    "training-status"
    "email-security"
    "evidence-cli"
    "access-last-used"
    "admin-access"
    "encrypt-check"
    "backup-test"
    "api-key-scanner"
    "firewall-rules"
    "patch-status"
    "network-scan"
    "gdpr-check"
    "vendor-cert"
    "policy-version"
    "incident-time"
    "db-encryption"
    "container-scan"
    "dns-security"
    "session-timeout"
    "data-classification"
    "compliance-score"
    "control-test"
    "risk-calculator"
    "audit-prep"
    "evidence-hash"
    "audit-export"
)

# Build all tools
for tool in "${TOOLS[@]}"; do
    build_tool "$tool"
done

echo ""
echo "========================================================"
echo "📊 Build Summary:"
echo "   Total:   $TOTAL"
echo -e "   ${GREEN}Success: $SUCCESS${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "   ${RED}Failed:  $FAILED${NC}"
fi
echo ""

if [ $SUCCESS -eq $TOTAL ]; then
    echo -e "${GREEN}✅ All tools built successfully!${NC}"
    echo ""
    echo "Binaries are in ./bin/"
    echo ""
    echo "Usage examples:"
    echo "  ./bin/soc2-check --help"
    echo "  ./bin/mfa-status --all"
    echo "  ./bin/public-bucket --provider aws"
    echo ""
    exit 0
else
    echo -e "${RED}⚠️  Some tools failed to build${NC}"
    echo ""
    echo "To build individually:"
    echo "  cd tools/cli/[tool-name]"
    echo "  go build -o [tool-name] ./cmd/[tool-name]"
    echo ""
    exit 1
fi
