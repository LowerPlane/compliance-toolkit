# LowerPlane Compliance Toolkit - Documentation

Welcome to the LowerPlane Compliance Toolkit documentation!

## 📚 Documentation Structure

### Quick Start Guides
- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Comprehensive getting started guide
- **[INSTALL.md](INSTALL.md)** - Installation instructions

### Project Overview
- **[INDEX.md](INDEX.md)** - Complete documentation index
- **[STRUCTURE.md](STRUCTURE.md)** - Project structure guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project summary (in parent folder)
- **[TOOLS.md](TOOLS.md)** - Complete tool listing (in parent folder)

### Implementation Details
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Implementation overview
- **[COMPLETE_SUMMARY.md](COMPLETE_SUMMARY.md)** - Complete project summary
- **[COMPLETE_IMPLEMENTATION_SUMMARY.md](COMPLETE_IMPLEMENTATION_SUMMARY.md)** - Detailed implementation
- **[IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md)** - Current status

### CLI Tools Documentation
- **[cli-tools/](cli-tools/)** - Individual CLI tool documentation
  - Each tool has its own README.md with usage examples
  - 33 CLI tools documented

### Reference
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick command reference

## 🚀 Quick Links

### For New Users
1. Start with [QUICK_START.md](QUICK_START.md)
2. Read [INSTALL.md](INSTALL.md) for installation
3. Check [GETTING_STARTED.md](GETTING_STARTED.md) for detailed guide

### For Developers
1. Read [STRUCTURE.md](STRUCTURE.md) for project layout
2. Check [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
3. Browse [cli-tools/](cli-tools/) for tool-specific docs

### For Contributors
1. Review [STRUCTURE.md](STRUCTURE.md)
2. Check individual tool documentation in [cli-tools/](cli-tools/)
3. Follow the patterns in existing tools

## 📦 CLI Tools (33 Tools)

All CLI tool documentation is in the `cli-tools/` directory:

### Tier 1: Core Tools
- soc2-check - SOC 2 compliance scanner
- mfa-status - MFA coverage checker
- public-bucket - Public storage scanner
- compliance-ci - CI/CD compliance checks
- password-policy - Password policy validator
- ssl-expiry - SSL certificate monitor

### Tier 2: Evidence & Access
- log-retention - Log retention checker
- training-status - Training tracker
- email-security - Email security checker
- evidence-cli - Evidence collector
- access-last-used - Stale account finder
- admin-access - Admin auditor
- encrypt-check - Encryption validator
- backup-test - Backup verifier

### Tier 3: Security Scanning
- api-key-scanner - Secret detector
- firewall-rules - Firewall auditor
- patch-status - Patch checker
- network-scan - Network scanner
- container-scan - Container scanner
- db-encryption - Database encryption
- dns-security - DNS security
- session-timeout - Session checker
- data-classification - Data classifier
- incident-time - Incident tracker

### Tier 4: Compliance & Audit
- gdpr-check - GDPR scanner
- vendor-cert - Vendor tracker
- policy-version - Policy manager
- compliance-score - Compliance calculator
- control-test - Control tester
- risk-calculator - Risk assessor
- audit-prep - Audit preparer
- evidence-hash - Evidence hasher
- audit-export - Audit exporter

## 🏗️ Project Structure

```
compliance-toolkit/
├── README.md                  # Main project README
├── docs/                      # Documentation (this folder)
│   ├── README.md             # This file
│   ├── QUICK_START.md        # Quick start guide
│   ├── GETTING_STARTED.md    # Detailed guide
│   ├── STRUCTURE.md          # Project structure
│   ├── cli-tools/            # CLI tool docs
│   │   ├── soc2-check/
│   │   ├── mfa-status/
│   │   └── ...
│   └── ...
├── tools/                     # Tool implementations
│   ├── cli/                  # 33 CLI tools
│   ├── cloud/                # 10 cloud tools
│   └── desktop/              # 7 desktop tools
└── shared/                    # Shared packages
    └── go/                   # Go shared code
```

## 🔗 External Links

- **GitHub Repository**: (to be added)
- **Website**: https://lowerplane.com
- **Documentation Site**: https://docs.lowerplane.com

## 📞 Support

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Email**: support@lowerplane.com

---

**Note**: All documentation has been organized in this `docs/` folder for easy access. The main `README.md` remains in the project root.
