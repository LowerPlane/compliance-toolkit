# Getting Started with LowerPlane Compliance Toolkit

Welcome! This guide will help you get up and running with the compliance toolkit.

## Prerequisites

### For CLI Tools
- Go 1.21 or higher
- Git

### For Cloud Tools
- Docker 24.0+
- Docker Compose 2.0+
- Node.js 18+ (for local development)

### For Desktop Applications
- Node.js 18+
- Electron dependencies (automatically installed)

---

## Quick Start (5 minutes)

### 1. Clone the Repository

```bash
git clone https://github.com/lowerplane/compliance-toolkit.git
cd compliance-toolkit
```

### 2. Build CLI Tools

```bash
# Build all CLI tools at once (recommended)
./BUILD_ALL.sh

# Or use Makefile
make build-cli

# Or build individual tools
cd tools/cli/soc2-check
go build -o soc2-check ./cmd
```

### 3. Run Your First Scan

```bash
# SOC 2 compliance check
./bin/soc2-check --provider aws --region us-east-1

# MFA status check
./bin/mfa-status --all --output mfa-report.csv

# Public bucket scan
./bin/public-bucket --provider all
```

### 4. Try the Demo

```bash
# Run all three tools with sample output
make demo
```

---

## Working with Cloud Tools

### PolicyHub (Policy Management)

```bash
# Navigate to PolicyHub
cd tools/cloud/policy-hub

# Start with Docker Compose
docker-compose up -d

# Access the application
open http://localhost:5173

# View API health
curl http://localhost:3001/health

# Stop when done
docker-compose down
```

Or use the Makefile:

```bash
# From project root
make start-policy-hub

# When done
make stop-policy-hub
```

---

## Working with Desktop Applications

### Compliance Desktop

```bash
# Navigate to the app
cd tools/desktop/compliance-desktop

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for your platform
npm run build
```

---

## Development Workflow

### Adding Changes to CLI Tools

```bash
# 1. Navigate to the tool
cd tools/cli/soc2-check

# 2. Make your changes to the code
# Edit cmd/main.go or files in pkg/

# 3. Test your changes
go test ./...

# 4. Build the tool (simplified path)
go build -o soc2-check ./cmd

# 5. Test the binary
./soc2-check --help
```

### Making Changes to Cloud Tools

```bash
# 1. Navigate to PolicyHub
cd tools/cloud/policy-hub

# 2. Start in development mode
docker-compose up

# 3. Make changes to backend or frontend
# Backend: backend/src/**/*.ts
# Frontend: frontend/src/**/*.tsx

# 4. Changes will hot-reload automatically

# 5. Stop when done
docker-compose down
```

---

## Installation Options

### Option 1: Use from `bin/` directory (Recommended for testing)

```bash
# Build tools
make build-cli

# Run from bin/
./bin/soc2-check --help
./bin/mfa-status --help
./bin/public-bucket --help
```

### Option 2: Install to `/usr/local/bin`

```bash
# Build and install
make install

# Now you can run from anywhere
soc2-check --help
mfa-status --help
public-bucket --help

# To uninstall
make uninstall
```

### Option 3: Add to PATH

```bash
# Add to your shell profile (~/.zshrc or ~/.bashrc)
export PATH="$PATH:/path/to/compliance-toolkit/bin"

# Reload your shell
source ~/.zshrc  # or source ~/.bashrc
```

---

## Available Make Commands

Run `make help` to see all available commands:

```bash
$ make help

LowerPlane Compliance Toolkit - Makefile

Available targets:
  build-cli            Build all CLI tools
  build-cloud          Build cloud tools
  build-desktop        Build desktop applications
  build-mfa-status     Build mfa-status tool
  build-public-bucket  Build public-bucket tool
  build-soc2-check     Build soc2-check tool
  clean                Clean build artifacts
  demo                 Build and run demo
  dev                  Start development environment
  fmt                  Format Go code
  help                 Show this help message
  install              Install CLI tools to /usr/local/bin
  install-deps-cli     Install Go dependencies for CLI tools
  lint                 Run linters
  start-policy-hub     Start PolicyHub with Docker Compose
  stop-policy-hub      Stop PolicyHub
  test-cli             Run tests for CLI tools
  uninstall            Uninstall CLI tools from /usr/local/bin
```

---

## Project Structure

```
compliance-toolkit/
├── bin/                    # Compiled binaries (created by make build-cli)
├── tools/
│   ├── cli/               # 43 CLI tools
│   │   ├── soc2-check/    # ✅ Implemented
│   │   ├── mfa-status/    # ✅ Implemented
│   │   ├── public-bucket/ # ✅ Implemented
│   │   └── ...            # 🔨 In progress
│   ├── cloud/             # 10 cloud tools
│   │   ├── policy-hub/    # ✅ Implemented
│   │   └── ...            # 🔨 In progress
│   └── desktop/           # 7 desktop apps
│       ├── compliance-desktop/ # ✅ Implemented
│       └── ...            # 🔨 In progress
├── docs/                  # Documentation
├── scripts/               # Build and deployment scripts
├── Makefile              # Build automation
├── README.md             # Project overview
├── TOOLS.md              # Complete tool listing
└── GETTING_STARTED.md    # This file
```

---

## Next Steps

1. **Explore Implemented Tools**
   - Try the three CLI tools: soc2-check, mfa-status, public-bucket
   - Start PolicyHub and explore the UI
   - Build the Compliance Desktop app

2. **Read the Documentation**
   - [README.md](README.md) - Project overview
   - [TOOLS.md](TOOLS.md) - Complete tool listing
   - Individual tool READMEs in each tool directory

3. **Contribute**
   - Pick a tool from TOOLS.md marked as 🔨 (In Progress)
   - Implement the functionality
   - Submit a pull request

4. **Get Help**
   - GitHub Issues: Report bugs or request features
   - GitHub Discussions: Ask questions
   - Documentation: Check the docs/ folder

---

## Common Issues

### Go build errors

```bash
# Update Go modules
cd tools/cli/soc2-check
go mod tidy
go mod download
```

### Docker issues

```bash
# Reset Docker
docker-compose down -v
docker-compose up -d

# Check logs
docker-compose logs -f
```

### Permission denied when installing

```bash
# Use sudo for system-wide install
sudo make install

# Or install to user directory
mkdir -p ~/bin
cp bin/* ~/bin/
export PATH="$PATH:$HOME/bin"
```

---

## FAQ

**Q: Which tools should I start with?**
A: Start with the Tier 1 tools: soc2-check, mfa-status, and public-bucket. They're fully implemented and ready to use.

**Q: Can I use these in production?**
A: The implemented tools (marked ✅) have basic functionality. We recommend thorough testing before production use.

**Q: How do I contribute?**
A: Check TOOLS.md for tools marked 🔨, pick one, implement it following the existing patterns, and submit a PR.

**Q: Are there pre-built binaries?**
A: Not yet. Currently, you need to build from source. Binary releases are planned for future versions.

**Q: What cloud providers are supported?**
A: Currently AWS, GCP, and Azure are supported by the core tools. Additional providers can be added.

---

## Support

- 📖 Documentation: [README.md](README.md) and [TOOLS.md](TOOLS.md)
- 🐛 Issues: [GitHub Issues](https://github.com/lowerplane/compliance-toolkit/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/lowerplane/compliance-toolkit/discussions)
- 🌐 Website: https://lowerplane.com

---

Happy compliance automation! 🚀
