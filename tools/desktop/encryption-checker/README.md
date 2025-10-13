# EncryptionChecker

Local disk encryption and file-level encryption auditing tool.

## Features

- 🔐 Disk encryption status check
- 📁 File-level encryption audit
- 🔍 Unencrypted file scanner
- 📊 Encryption compliance reports
- 🚨 Non-compliant device alerts
- 📈 Organization-wide dashboard

## Installation

### macOS
```bash
brew install --cask lowerplane-encryption-checker
```

### Windows
```powershell
winget install LowerPlane.EncryptionChecker
```

### Linux
```bash
# Download AppImage
wget https://releases.lowerplane.com/encryption-checker-latest.AppImage
```

## Features

### Disk Encryption Detection

**macOS:**
- FileVault status
- Recovery key escrowed
- Encryption strength

**Windows:**
- BitLocker status
- TPM configuration
- Recovery key backup

**Linux:**
- LUKS encryption
- dm-crypt status
- Key management

### File-Level Scanning

Scan for unencrypted sensitive files:
- Documents (DOC, PDF, XLS)
- Databases (SQL, DB)
- Credentials (PEM, KEY, P12)
- Code repositories
- Email archives

### Classification

Identify files by data type:
- PII (Social Security Numbers, Credit Cards)
- PHI (Health records)
- Financial data
- Intellectual property
- Customer data

## Usage

1. Launch EncryptionChecker
2. Run disk encryption check
3. Scan for unencrypted files
4. Review findings
5. Enable encryption as needed
6. Generate compliance report

## Checks Performed

```yaml
checks:
  - disk_encryption:
      - status: enabled/disabled
      - algorithm: AES-256
      - recovery_key: backed_up

  - file_scan:
      - sensitive_files: found/not_found
      - classification: PII/PHI/Financial
      - encryption_status: encrypted/unencrypted

  - compliance:
      - meets_soc2: yes/no
      - meets_hipaa: yes/no
      - meets_gdpr: yes/no
```

## Compliance Requirements

**SOC 2 CC6.1:**
- Encryption at rest
- Full disk encryption
- Key management

**HIPAA §164.312(a)(2)(iv):**
- Encryption of ePHI
- At rest and in transit

**GDPR Article 32:**
- Pseudonymisation and encryption
- Appropriate technical measures

## Reports

Generate detailed reports:
- Disk encryption status
- Unencrypted files found
- Compliance gaps
- Remediation steps
- Executive summary

## Configuration

```json
{
  "scan_paths": [
    "~/Documents",
    "~/Desktop",
    "~/Downloads"
  ],
  "exclude_patterns": [
    "node_modules",
    ".git",
    "cache"
  ],
  "sensitive_patterns": [
    "*.pem",
    "*.key",
    "*password*",
    "*credential*"
  ],
  "schedule": "weekly"
}
```

## Agent Mode

Deploy as background agent:
- Continuous monitoring
- Real-time alerts
- Central reporting
- Policy enforcement
