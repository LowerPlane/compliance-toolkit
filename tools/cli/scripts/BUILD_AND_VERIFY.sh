#!/bin/bash
# Build and verify all CLI compliance tools

set -e

TOOLS_DIR="/Users/apple/development/git/lowerplane/compliance-toolkit/tools/cli"
BUILD_LOG="$TOOLS_DIR/build.log"
RESULTS_FILE="$TOOLS_DIR/verification_results.txt"

echo "=== Building and Verifying All CLI Tools ===" | tee "$RESULTS_FILE"
echo "Started: $(date)" | tee -a "$RESULTS_FILE"
echo "" | tee -a "$RESULTS_FILE"

# Initialize counters
TOTAL_TOOLS=0
SUCCESSFUL_BUILDS=0
FAILED_BUILDS=0

# Create shared go.mod if it doesn't exist
SHARED_DIR="/Users/apple/development/git/lowerplane/compliance-toolkit/shared/go"
if [ ! -f "$SHARED_DIR/go.mod" ]; then
    echo "Creating shared go.mod..." | tee -a "$RESULTS_FILE"
    cat > "$SHARED_DIR/go.mod" << 'EOF'
module github.com/lowerplane/compliance-toolkit/shared/go

go 1.21

require (
	github.com/spf13/cobra v1.8.0
)

require (
	github.com/inconshreveable/mousetrap v1.1.0 // indirect
	github.com/spf13/pflag v1.0.5 // indirect
)
EOF
fi

# Build each tool
cd "$TOOLS_DIR"

for tool_dir in */; do
    # Skip if not a directory or doesn't have go.mod
    if [ ! -f "${tool_dir}go.mod" ]; then
        continue
    fi

    tool_name="${tool_dir%/}"
    TOTAL_TOOLS=$((TOTAL_TOOLS + 1))

    echo "Building $tool_name..." | tee -a "$RESULTS_FILE"

    cd "$tool_dir"

    # Download dependencies
    if go mod download 2>&1 | tee -a "$BUILD_LOG"; then
        # Attempt build
        if go build -o "$tool_name" "./cmd/$tool_name" 2>&1 | tee -a "$BUILD_LOG"; then
            if [ -f "$tool_name" ]; then
                SUCCESSFUL_BUILDS=$((SUCCESSFUL_BUILDS + 1))
                echo "  ✅ SUCCESS - binary created" | tee -a "$RESULTS_FILE"

                # Verify binary works
                if ./"$tool_name" --help > /dev/null 2>&1; then
                    echo "  ✅ --help works" | tee -a "$RESULTS_FILE"
                else
                    echo "  ⚠️  --help failed" | tee -a "$RESULTS_FILE"
                fi

                # Check binary size
                SIZE=$(du -h "$tool_name" | cut -f1)
                echo "  📦 Size: $SIZE" | tee -a "$RESULTS_FILE"
            else
                FAILED_BUILDS=$((FAILED_BUILDS + 1))
                echo "  ❌ FAILED - binary not created" | tee -a "$RESULTS_FILE"
            fi
        else
            FAILED_BUILDS=$((FAILED_BUILDS + 1))
            echo "  ❌ FAILED - build error" | tee -a "$RESULTS_FILE"
        fi
    else
        FAILED_BUILDS=$((FAILED_BUILDS + 1))
        echo "  ❌ FAILED - dependency download error" | tee -a "$RESULTS_FILE"
    fi

    cd "$TOOLS_DIR"
    echo "" | tee -a "$RESULTS_FILE"
done

# Summary
echo "=== Build Summary ===" | tee -a "$RESULTS_FILE"
echo "Total Tools: $TOTAL_TOOLS" | tee -a "$RESULTS_FILE"
echo "Successful: $SUCCESSFUL_BUILDS" | tee -a "$RESULTS_FILE"
echo "Failed: $FAILED_BUILDS" | tee -a "$RESULTS_FILE"
echo "Success Rate: $(awk "BEGIN {printf \"%.1f%%\", ($SUCCESSFUL_BUILDS/$TOTAL_TOOLS)*100}")" | tee -a "$RESULTS_FILE"
echo "" | tee -a "$RESULTS_FILE"

# Check for key files
echo "=== File Verification ===" | tee -a "$RESULTS_FILE"
MAIN_GO_COUNT=$(find . -name "main.go" -type f | wc -l | tr -d ' ')
GO_MOD_COUNT=$(find . -name "go.mod" -type f | wc -l | tr -d ' ')
README_COUNT=$(find . -name "README.md" -type f | wc -l | tr -d ' ')

echo "main.go files: $MAIN_GO_COUNT" | tee -a "$RESULTS_FILE"
echo "go.mod files: $GO_MOD_COUNT" | tee -a "$RESULTS_FILE"
echo "README.md files: $README_COUNT" | tee -a "$RESULTS_FILE"
echo "" | tee -a "$RESULTS_FILE"

# List all built binaries
echo "=== Built Binaries ===" | tee -a "$RESULTS_FILE"
for tool_dir in */; do
    tool_name="${tool_dir%/}"
    if [ -f "${tool_dir}${tool_name}" ]; then
        echo "✅ ${tool_name}" | tee -a "$RESULTS_FILE"
    fi
done

echo "" | tee -a "$RESULTS_FILE"
echo "Completed: $(date)" | tee -a "$RESULTS_FILE"
echo "" | tee -a "$RESULTS_FILE"
echo "Full build log: $BUILD_LOG" | tee -a "$RESULTS_FILE"
echo "Results saved to: $RESULTS_FILE" | tee -a "$RESULTS_FILE"

# Create a summary for README
cat > "$TOOLS_DIR/BUILD_STATUS.md" << EOF
# Build Status

**Date**: $(date)
**Total Tools**: $TOTAL_TOOLS
**Successful Builds**: $SUCCESSFUL_BUILDS
**Failed Builds**: $FAILED_BUILDS
**Success Rate**: $(awk "BEGIN {printf \"%.1f%%\", ($SUCCESSFUL_BUILDS/$TOTAL_TOOLS)*100}")

## Tool Status

EOF

for tool_dir in */; do
    tool_name="${tool_dir%/}"
    if [ -f "${tool_dir}go.mod" ]; then
        if [ -f "${tool_dir}${tool_name}" ]; then
            echo "- ✅ **${tool_name}** - Built successfully" >> "$TOOLS_DIR/BUILD_STATUS.md"
        else
            echo "- ❌ **${tool_name}** - Build failed" >> "$TOOLS_DIR/BUILD_STATUS.md"
        fi
    fi
done

cat >> "$TOOLS_DIR/BUILD_STATUS.md" << EOF

## Quick Test

\`\`\`bash
# Test any built tool
cd tools/cli/patch-status
./patch-status --help

# Or
cd tools/cli/network-scan
./network-scan --help
\`\`\`

## Build All

\`\`\`bash
./BUILD_AND_VERIFY.sh
\`\`\`
EOF

echo ""
echo "✅ Build verification complete!"
echo "📊 Results: $SUCCESSFUL_BUILDS/$TOTAL_TOOLS tools built successfully"
echo "📄 See $RESULTS_FILE for details"
echo "📄 See BUILD_STATUS.md for status summary"
