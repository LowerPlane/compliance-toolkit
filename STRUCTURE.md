# LowerPlane Compliance Toolkit - Directory Structure

## Simplified CLI Tool Structure

All CLI tools follow this **simplified structure** with `main.go` directly in the `cmd/` folder:

```
tools/cli/[tool-name]/
├── cmd/
│   └── main.go          # Main executable (simplified path)
├── pkg/                 # Optional: shared packages
│   └── checker/         # Tool-specific logic
├── go.mod              # Go module definition
└── README.md           # Tool documentation
```

## Build Command

Each tool builds with this simple command:

```bash
cd tools/cli/[tool-name]
go build -o [tool-name] ./cmd
```

**Note:** The build path is `./cmd` (not `./cmd/[tool-name]`)

## Complete Structure

```
compliance-toolkit/
├── tools/
│   ├── cli/                           # 33 CLI tools
│   │   ├── soc2-check/
│   │   │   ├── cmd/
│   │   │   │   └── main.go           # ✅ Simplified path
│   │   │   ├── go.mod
│   │   │   └── README.md
│   │   ├── mfa-status/
│   │   │   ├── cmd/
│   │   │   │   └── main.go           # ✅ Simplified path
│   │   │   ├── go.mod
│   │   │   └── README.md
│   │   ├── public-bucket/
│   │   │   ├── cmd/
│   │   │   │   └── main.go           # ✅ Simplified path
│   │   │   ├── go.mod
│   │   │   └── README.md
│   │   └── [30 more tools...]
│   │
│   ├── cloud/                         # 10 cloud tools
│   │   ├── policy-hub/
│   │   │   ├── frontend/
│   │   │   │   ├── src/
│   │   │   │   └── package.json
│   │   │   ├── backend/
│   │   │   │   ├── src/
│   │   │   │   └── package.json
│   │   │   ├── docker-compose.yml
│   │   │   └── README.md
│   │   └── [9 more tools...]
│   │
│   └── desktop/                       # 7 desktop tools
│       ├── compliance-desktop/
│       │   ├── src/
│       │   │   ├── main/
│       │   │   └── renderer/
│       │   ├── package.json
│       │   └── README.md
│       └── [6 more tools...]
│
├── shared/
│   ├── go/                            # Shared Go packages
│   │   ├── logger/
│   │   │   └── logger.go
│   │   ├── config/
│   │   │   └── config.go
│   │   ├── background/
│   │   │   └── task.go
│   │   └── reporter/
│   │       └── reporter.go
│   └── typescript/                    # Shared TypeScript
│
├── docs/                              # Documentation
├── scripts/                           # Build scripts
├── configs/                           # Config templates
├── tests/                             # Test suites
│
├── bin/                               # Compiled binaries
├── .gitignore                         # Git ignore rules
├── Makefile                           # Build automation
├── BUILD_ALL.sh                       # Build script
├── README.md                          # Main readme
├── TOOLS.md                           # Tool listing
├── GETTING_STARTED.md                 # Quick start
├── PROJECT_SUMMARY.md                 # Project summary
└── STRUCTURE.md                       # This file
```

## Key Points

### ✅ Simplified Path Structure

**Old (Complex):**
```
tools/cli/tool-name/cmd/tool-name/main.go
go build -o tool-name ./cmd/tool-name
```

**New (Simplified):**
```
tools/cli/tool-name/cmd/main.go
go build -o tool-name ./cmd
```

### ✅ Go Module Structure

Each tool has its own go.mod with shared package references:

```go
module github.com/lowerplane/tool-name

go 1.21

replace github.com/lowerplane/compliance-toolkit/shared/go => ../../../shared/go

require github.com/lowerplane/compliance-toolkit/shared/go v0.0.0-00010101000000-000000000000
```

### ✅ Build Process

```bash
# Build single tool
cd tools/cli/soc2-check
go build -o soc2-check ./cmd

# Build all tools
./BUILD_ALL.sh

# Using Makefile
make build-cli
```

## Tool Categories

### Tier 1: Core Tools (6)
- soc2-check, mfa-status, public-bucket
- compliance-ci, password-policy, ssl-expiry

### Tier 2: Evidence & Access (8)
- log-retention, training-status, email-security, evidence-cli
- access-last-used, admin-access, encrypt-check, backup-test

### Tier 3: Security Scanning (10)
- api-key-scanner, firewall-rules, patch-status, network-scan
- container-scan, db-encryption, dns-security, session-timeout
- data-classification, incident-time

### Tier 4: Compliance & Audit (9)
- gdpr-check, vendor-cert, policy-version
- compliance-score, control-test, risk-calculator
- audit-prep, evidence-hash, audit-export

## File Counts

- **CLI Tools**: 33 tools
- **Main Files**: 33 cmd/main.go files
- **Go Modules**: 33 go.mod files
- **READMEs**: 50+ documentation files
- **Shared Packages**: 4 packages

## Binary Output

All compiled binaries are placed in:
```
bin/
├── soc2-check
├── mfa-status
├── public-bucket
└── [30 more binaries...]
```

This simplified structure makes it easier to:
- Navigate the codebase
- Build tools consistently
- Understand the project layout
- Add new tools following the same pattern
