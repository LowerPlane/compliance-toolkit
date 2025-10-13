# PasswordAuditor

Local password policy auditing and weak password detection tool.

## Features

- 🔐 Password strength analysis
- 📊 Policy compliance checking
- 🔍 Weak password detection
- 📈 Password age tracking
- 🚨 Reused password alerts
- 📋 Compliance reports

## Installation

### macOS
```bash
brew install --cask lowerplane-password-auditor
```

### Windows
```powershell
winget install LowerPlane.PasswordAuditor
```

### Linux
```bash
wget https://releases.lowerplane.com/password-auditor-latest.AppImage
chmod +x password-auditor-latest.AppImage
```

## Features

### Password Analysis

**Strength Checks:**
- Length (minimum 14 characters)
- Complexity (upper, lower, numbers, special)
- Common patterns
- Dictionary words
- Keyboard patterns (qwerty, 12345)

**Policy Compliance:**
- Minimum length requirements
- Complexity requirements
- Expiration period
- Password history
- Lockout policy

### Integration Support

- **macOS Keychain**
- **Windows Credential Manager**
- **1Password** (via CLI)
- **LastPass** (via API)
- **Bitwarden** (via CLI)
- **KeePass** databases

## Usage

1. Launch PasswordAuditor
2. Select password source
3. Run audit scan
4. Review findings
5. Export weak password report
6. Remediate identified issues

## Audit Checks

```yaml
password_policy:
  min_length: 14
  require_uppercase: true
  require_lowercase: true
  require_numbers: true
  require_special: true
  max_age_days: 90
  password_history: 10
  lockout_threshold: 5

checks:
  - weak_passwords
  - reused_passwords
  - expired_passwords
  - common_passwords
  - policy_violations
```

## Reports

Generate reports showing:
- Total passwords audited
- Weak passwords found
- Policy violations
- Reused passwords
- Expired passwords
- Recommended actions

## Sample Output

```
Password Audit Report
=====================
Date: 2025-01-15
Total Passwords: 247

Findings:
  ❌ Weak Passwords: 12
  ⚠️ Reused Passwords: 8
  ⏰ Expired Passwords: 15
  ✅ Compliant: 212

Critical Issues:
  1. Admin account: Password too short (8 chars)
  2. Database password: Common pattern detected
  3. API key: Not rotated in 365 days

Recommendations:
  - Update 12 weak passwords immediately
  - Implement unique passwords for each service
  - Enable password expiration (90 days)
  - Use password manager
```

## Compliance

**SOC 2 CC6.1:**
- Strong password requirements
- Regular password changes
- Password complexity

**NIST 800-63B:**
- Minimum 8 characters (recommend 14+)
- Check against breach databases
- No composition rules required
- Password expiration not recommended

## Privacy

- All analysis performed locally
- No passwords sent to cloud
- Encrypted storage of results
- Audit logs maintained

## Configuration

```json
{
  "policy": {
    "min_length": 14,
    "require_complexity": true,
    "max_age_days": 90,
    "check_breach_db": true
  },
  "sources": [
    "keychain",
    "1password",
    "lastpass"
  ],
  "schedule": "monthly"
}
```
