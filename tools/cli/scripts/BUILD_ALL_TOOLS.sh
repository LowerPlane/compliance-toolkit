#!/bin/bash

# Build All 33 CLI Compliance Tools

set -e

CLI_DIR="$(cd "$(dirname "$0")" && pwd)"
BUILD_DIR="${CLI_DIR}/bin"

mkdir -p "${BUILD_DIR}"

GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}=== Building All CLI Compliance Tools ===${NC}\n"

# Tool list
TOOLS=(
    soc2-check mfa-status public-bucket compliance-ci password-policy
    ssl-expiry log-retention training-status email-security evidence-cli
    access-last-used admin-access encrypt-check backup-test api-key-scanner
    firewall-rules patch-status network-scan gdpr-check vendor-cert
    policy-version incident-time db-encryption container-scan dns-security
    session-timeout data-classification compliance-score control-test
    risk-calculator audit-prep evidence-hash audit-export
)

BUILT=0
FAILED=0

for tool in "${TOOLS[@]}"; do
    echo -e "${BLUE}Building ${tool}...${NC}"

    cd "${CLI_DIR}/${tool}"

    if go build -o "${BUILD_DIR}/${tool}" ./cmd; then
        echo -e "${GREEN}✓ Built ${tool}${NC}\n"
        ((BUILT++))
    else
        echo -e "${RED}✗ Failed to build ${tool}${NC}\n"
        ((FAILED++))
    fi
done

echo -e "\n${BLUE}=== Build Summary ===${NC}"
echo -e "Successfully built: ${GREEN}${BUILT}${NC}/33 tools"
echo -e "Failed: ${RED}${FAILED}${NC}/33 tools"
echo -e "\nBinaries location: ${BUILD_DIR}"

if [ $FAILED -eq 0 ]; then
    echo -e "\n${GREEN}All tools built successfully!${NC}"
    exit 0
else
    echo -e "\n${RED}Some tools failed to build${NC}"
    exit 1
fi
