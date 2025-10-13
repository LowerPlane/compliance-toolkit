#!/bin/bash

# Build script for all CLI compliance tools
# Usage: ./BUILD_ALL.sh

set -e  # Exit on error

echo "================================================"
echo "Building All Compliance CLI Tools"
echo "================================================"

TOOLS=(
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
)

BUILD_DIR="$(pwd)/bin"
mkdir -p "$BUILD_DIR"

echo ""
echo "Build directory: $BUILD_DIR"
echo ""

TOTAL=${#TOOLS[@]}
CURRENT=0
FAILED=()

for tool in "${TOOLS[@]}"; do
    CURRENT=$((CURRENT + 1))
    echo "[$CURRENT/$TOTAL] Building $tool..."

    if [ -d "$tool" ]; then
        cd "$tool"

        # Download dependencies
        if ! go mod download 2>/dev/null; then
            echo "  ⚠️  Warning: Could not download dependencies for $tool"
        fi

        # Build
        if go build -o "$BUILD_DIR/$tool" "./cmd/$tool" 2>/dev/null; then
            echo "  ✅ Built successfully: $BUILD_DIR/$tool"
        else
            echo "  ❌ Build failed: $tool"
            FAILED+=("$tool")
        fi

        cd ..
    else
        echo "  ❌ Directory not found: $tool"
        FAILED+=("$tool")
    fi

    echo ""
done

echo "================================================"
echo "Build Summary"
echo "================================================"
echo "Total tools: $TOTAL"
echo "Successful: $((TOTAL - ${#FAILED[@]}))"
echo "Failed: ${#FAILED[@]}"

if [ ${#FAILED[@]} -gt 0 ]; then
    echo ""
    echo "Failed builds:"
    for tool in "${FAILED[@]}"; do
        echo "  - $tool"
    done
    exit 1
fi

echo ""
echo "✅ All tools built successfully!"
echo ""
echo "Binaries are located in: $BUILD_DIR"
echo ""
echo "To add to PATH:"
echo "  export PATH=\$PATH:$BUILD_DIR"
echo ""
