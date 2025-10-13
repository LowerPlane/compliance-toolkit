# Installation Guide - Compliance CLI Tools

This guide covers installation and setup for all 10 compliance CLI tools.

## Prerequisites

- **Go 1.21 or higher** - [Download Go](https://golang.org/dl/)
- **Git** - For cloning the repository
- **Unix-like OS** - Linux, macOS, or WSL on Windows

## Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/lowerplane/compliance-toolkit.git
cd compliance-toolkit/tools/cli
```

### 2. Build All Tools

```bash
# Make build script executable
chmod +x BUILD_ALL.sh

# Build all tools
./BUILD_ALL.sh
```

This will create binaries in `./bin/` directory.

### 3. Add to PATH

```bash
# Add to current session
export PATH=$PATH:$(pwd)/bin

# Add permanently to ~/.bashrc or ~/.zshrc
echo 'export PATH=$PATH:/path/to/compliance-toolkit/tools/cli/bin' >> ~/.bashrc
source ~/.bashrc
```

### 4. Verify Installation

```bash
# Check each tool
log-retention --help
training-status --help
email-security --help
evidence-cli --help
access-last-used --help
admin-access --help
encrypt-check --help
backup-test --help
api-key-scanner --help
firewall-rules --help
```

## Individual Tool Installation

If you only need specific tools:

```bash
cd tools/cli/<tool-name>
go mod download
go build -o <tool-name> ./cmd/<tool-name>

# Move to system path (optional)
sudo mv <tool-name> /usr/local/bin/
```

Example for log-retention:
```bash
cd tools/cli/log-retention
go build -o log-retention ./cmd/log-retention
sudo mv log-retention /usr/local/bin/
```

## Configuration

### Create Config Directory

```bash
mkdir -p ~/.lowerplane
```

### Create Configuration File

Create `~/.lowerplane/config.json`:

```json
{
  "aws_region": "us-east-1",
  "gcp_project": "my-project-id",
  "azure_subscription": "your-subscription-id",
  "output_format": "json",
  "verbose": false
}
```

## Cloud Provider Setup

### AWS Configuration

```bash
# Install AWS CLI
pip install awscli

# Configure credentials
aws configure

# Or set environment variables
export AWS_REGION=us-east-1
export AWS_ACCESS_KEY_ID=your-key
export AWS_SECRET_ACCESS_KEY=your-secret
```

### Azure Configuration

```bash
# Install Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login
az login

# Set subscription
az account set --subscription "your-subscription-id"
```

### GCP Configuration

```bash
# Install gcloud CLI
curl https://sdk.cloud.google.com | bash

# Initialize and authenticate
gcloud init
gcloud auth application-default login

# Set project
gcloud config set project your-project-id
```

## Docker Installation

### Build Docker Images

```bash
# Build image for a specific tool
docker build -t compliance/log-retention -f tools/cli/log-retention/Dockerfile .

# Run in container
docker run --rm -v ~/.aws:/root/.aws compliance/log-retention --min-days 90
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  log-retention:
    build:
      context: .
      dockerfile: tools/cli/log-retention/Dockerfile
    volumes:
      - ~/.aws:/root/.aws:ro
      - ./reports:/reports
    command: ["--min-days", "90", "--output", "/reports/log-retention.json"]

  api-key-scanner:
    build:
      context: .
      dockerfile: tools/cli/api-key-scanner/Dockerfile
    volumes:
      - ./src:/src:ro
      - ./reports:/reports
    command: ["--path", "/src", "--output", "/reports/secrets.json"]
```

Run with:
```bash
docker-compose up
```

## System-Wide Installation

### macOS (Homebrew)

Create a Homebrew formula:

```ruby
# Formula/compliance-toolkit.rb
class ComplianceToolkit < Formula
  desc "Compliance CLI tools for cloud security"
  homepage "https://github.com/lowerplane/compliance-toolkit"
  url "https://github.com/lowerplane/compliance-toolkit/archive/v1.0.0.tar.gz"
  sha256 "your-sha256-here"

  depends_on "go" => :build

  def install
    cd "tools/cli" do
      system "./BUILD_ALL.sh"
      bin.install Dir["bin/*"]
    end
  end

  test do
    system "#{bin}/log-retention", "--help"
  end
end
```

Install:
```bash
brew install ./Formula/compliance-toolkit.rb
```

### Linux (Debian/Ubuntu)

Create `.deb` package:

```bash
# Install packaging tools
sudo apt-get install dpkg-dev

# Create package structure
mkdir -p compliance-toolkit-1.0.0/DEBIAN
mkdir -p compliance-toolkit-1.0.0/usr/local/bin

# Copy binaries
cp bin/* compliance-toolkit-1.0.0/usr/local/bin/

# Create control file
cat > compliance-toolkit-1.0.0/DEBIAN/control << EOF
Package: compliance-toolkit
Version: 1.0.0
Section: utils
Priority: optional
Architecture: amd64
Maintainer: Your Name <your@email.com>
Description: Compliance CLI tools for cloud security
EOF

# Build package
dpkg-deb --build compliance-toolkit-1.0.0

# Install
sudo dpkg -i compliance-toolkit-1.0.0.deb
```

## Verification

### Test Individual Tools

```bash
# Test log retention
log-retention --min-days 90 --verbose

# Test secret scanner
api-key-scanner --path ./test-data

# Test email security
email-security --domain example.com
```

### Run Sample Compliance Scan

```bash
#!/bin/bash
# compliance-scan.sh - Run all checks

DATE=$(date +%Y-%m-%d)
REPORT_DIR="./compliance-reports-$DATE"
mkdir -p "$REPORT_DIR"

echo "Running compliance scans..."

log-retention --min-days 90 --format json --output "$REPORT_DIR/log-retention.json"
training-status --format csv --output "$REPORT_DIR/training.csv"
email-security --domain example.com --format html --output "$REPORT_DIR/email.html"
access-last-used --stale-days 90 --format json --output "$REPORT_DIR/access.json"
admin-access --format json --output "$REPORT_DIR/admin.json"
encrypt-check --format json --output "$REPORT_DIR/encryption.json"
backup-test --max-age 7 --format json --output "$REPORT_DIR/backups.json"
api-key-scanner --path ./src --format csv --output "$REPORT_DIR/secrets.csv"
firewall-rules --format json --output "$REPORT_DIR/firewall.json"

echo "Compliance scan complete! Reports in: $REPORT_DIR"
```

## Troubleshooting

### Build Issues

**Problem:** `go: module not found`
```bash
# Solution: Download dependencies
cd tools/cli/<tool-name>
go mod download
go mod tidy
```

**Problem:** `cannot find package`
```bash
# Solution: Verify Go version
go version  # Should be 1.21+

# Update Go modules
go get -u ./...
```

### Runtime Issues

**Problem:** `AWS credentials not found`
```bash
# Solution: Set credentials
export AWS_REGION=us-east-1
export AWS_ACCESS_KEY_ID=your-key
export AWS_SECRET_ACCESS_KEY=your-secret

# Or use AWS CLI
aws configure
```

**Problem:** `Permission denied`
```bash
# Solution: Make binaries executable
chmod +x bin/*

# Or if installed system-wide
sudo chmod +x /usr/local/bin/<tool-name>
```

### Platform-Specific Issues

**macOS:**
```bash
# If facing security warnings
xattr -d com.apple.quarantine bin/*
```

**Linux:**
```bash
# If missing dependencies
sudo apt-get update
sudo apt-get install build-essential
```

**Windows (WSL):**
```bash
# Ensure WSL 2 is being used
wsl --set-default-version 2

# Install Go in WSL
wget https://go.dev/dl/go1.21.0.linux-amd64.tar.gz
sudo tar -C /usr/local -xzf go1.21.0.linux-amd64.tar.gz
export PATH=$PATH:/usr/local/go/bin
```

## Updating

### Update to Latest Version

```bash
cd compliance-toolkit
git pull origin main

cd tools/cli
./BUILD_ALL.sh
```

### Update Individual Tool

```bash
cd tools/cli/<tool-name>
git pull origin main
go build -o <tool-name> ./cmd/<tool-name>
```

## Uninstallation

### Remove Binaries

```bash
# If installed system-wide
sudo rm /usr/local/bin/log-retention
sudo rm /usr/local/bin/training-status
sudo rm /usr/local/bin/email-security
sudo rm /usr/local/bin/evidence-cli
sudo rm /usr/local/bin/access-last-used
sudo rm /usr/local/bin/admin-access
sudo rm /usr/local/bin/encrypt-check
sudo rm /usr/local/bin/backup-test
sudo rm /usr/local/bin/api-key-scanner
sudo rm /usr/local/bin/firewall-rules

# Or all at once
sudo rm /usr/local/bin/{log-retention,training-status,email-security,evidence-cli,access-last-used,admin-access,encrypt-check,backup-test,api-key-scanner,firewall-rules}
```

### Remove Configuration

```bash
rm -rf ~/.lowerplane
```

### Remove Repository

```bash
cd ..
rm -rf compliance-toolkit
```

## Support

- **Documentation**: See individual tool READMEs
- **Issues**: https://github.com/lowerplane/compliance-toolkit/issues
- **Community**: Join our Slack/Discord

## Next Steps

1. Configure cloud credentials
2. Run sample scans
3. Set up automated scheduling (cron/systemd)
4. Integrate with CI/CD pipelines
5. Set up alerting and monitoring

See `TOOLS_SUMMARY.md` for detailed tool documentation.
