# Build and Utility Scripts

This folder contains all build scripts and utility tools for the LowerPlane Compliance Toolkit.

## Build Scripts

### Main Build Scripts

**BUILD_ALL_TOOLS.sh**
- Builds all 33 CLI tools
- Creates binaries in `bin/` directory
- Shows build progress and success/failure count
- **Usage**: `./scripts/BUILD_ALL_TOOLS.sh`

**BUILD_ALL.sh**
- Alternative build script
- Similar functionality to BUILD_ALL_TOOLS.sh
- **Usage**: `./scripts/BUILD_ALL.sh`

**BUILD_AND_VERIFY.sh**
- Builds all tools and runs verification
- Checks that all binaries work correctly
- **Usage**: `./scripts/BUILD_AND_VERIFY.sh`

### Verification Scripts

**VERIFY.sh**
- Verifies all built binaries
- Tests that each tool runs with --help
- Reports any issues
- **Usage**: `./scripts/VERIFY.sh`

## Generator Scripts

### Tool Generation

**GENERATE_ALL_TOOLS.sh**
- Generates all 33 CLI tool structures
- Creates cmd/main.go, go.mod, README.md for each
- Used during initial project setup
- **Usage**: `./scripts/GENERATE_ALL_TOOLS.sh`

**CREATE_TOOL_TEMPLATES.sh**
- Creates tool templates from scratch
- Generates boilerplate code
- **Usage**: `./scripts/CREATE_TOOL_TEMPLATES.sh`

**GENERATE_REMAINING_TOOLS.sh**
- Generates any missing tools
- Updates existing tool structure
- **Usage**: `./scripts/GENERATE_REMAINING_TOOLS.sh`

## Quick Reference

```bash
# Build all CLI tools
./scripts/BUILD_ALL_TOOLS.sh

# Build and verify
./scripts/BUILD_AND_VERIFY.sh

# Verify existing builds
./scripts/VERIFY.sh

# Generate new tools
./scripts/GENERATE_ALL_TOOLS.sh
```

## Script Details

### BUILD_ALL_TOOLS.sh

```bash
# Builds all 33 tools
# Output: Binaries in bin/ directory
# Exit code: 0 if all successful, 1 if any fail
```

**Features:**
- Colored output (green for success, red for failure)
- Progress indicators
- Build summary statistics
- Error reporting

### VERIFY.sh

```bash
# Verifies all binaries
# Runs each tool with --help flag
# Reports any failures
```

**Checks:**
- Binary exists
- Binary is executable
- Binary runs without errors
- --help flag works

## Directory Structure

```
scripts/
├── README.md                      # This file
├── BUILD_ALL.sh                   # Main build script
├── BUILD_ALL_TOOLS.sh             # Alternative build script
├── BUILD_AND_VERIFY.sh            # Build + verify
├── VERIFY.sh                      # Verification script
├── GENERATE_ALL_TOOLS.sh          # Tool generator
├── CREATE_TOOL_TEMPLATES.sh       # Template creator
└── GENERATE_REMAINING_TOOLS.sh    # Remaining tools generator
```

## Usage Examples

### Building Tools

```bash
# Navigate to project root
cd /path/to/compliance-toolkit

# Build all tools
./scripts/BUILD_ALL_TOOLS.sh

# Check output
ls bin/
```

### Verifying Build

```bash
# After building, verify
./scripts/VERIFY.sh

# Output shows which tools passed/failed
```

### Generating Tools

```bash
# Generate all tool structures
./scripts/GENERATE_ALL_TOOLS.sh

# Creates:
# - tools/cli/[tool-name]/cmd/main.go
# - tools/cli/[tool-name]/go.mod
# - tools/cli/[tool-name]/README.md
```

## Exit Codes

All scripts follow standard exit codes:
- **0** - Success
- **1** - Failure or errors occurred

## Logging

Scripts output to stdout/stderr:
- **stdout** - Progress and success messages
- **stderr** - Error messages and warnings

## Requirements

- **Go 1.21+** - For building CLI tools
- **Bash** - For running scripts
- **Unix-like environment** - macOS, Linux, WSL

## Troubleshooting

### Build Failures

```bash
# Check Go version
go version

# Verify Go modules
cd tools/cli/soc2-check
go mod download

# Build manually
go build -o soc2-check ./cmd
```

### Permission Issues

```bash
# Make scripts executable
chmod +x scripts/*.sh
```

### Missing Dependencies

```bash
# Install dependencies
cd tools/cli/[tool-name]
go mod tidy
```

## Contributing

When adding new scripts:
1. Follow existing naming conventions
2. Add documentation to this README
3. Include usage examples
4. Make scripts executable (`chmod +x`)
5. Test thoroughly before committing

---

**All scripts are located in the `scripts/` folder for easy organization and maintenance.**
