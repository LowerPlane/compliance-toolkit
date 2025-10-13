# BackupVerifier

Desktop application for backup integrity testing and verification.

## Features

- ✅ Backup integrity verification
- 🔍 File corruption detection
- 📊 Restore testing
- ⏱️ Scheduled verification
- 📈 Success rate tracking
- 🔔 Alert notifications
- 📋 Compliance reports

## Installation

### macOS
```bash
brew install --cask lowerplane-backup-verifier
```

### Windows
```powershell
winget install LowerPlane.BackupVerifier
```

### Linux
```bash
# Download AppImage
wget https://releases.lowerplane.com/backup-verifier-latest.AppImage
chmod +x backup-verifier-latest.AppImage
```

## Features

### Verification Tests

1. **File Integrity**
   - Hash comparison (SHA-256)
   - File size validation
   - Metadata verification

2. **Restore Testing**
   - Test restore to temp location
   - Validate file accessibility
   - Verify data integrity

3. **Backup Age**
   - Check last backup time
   - Alert on stale backups
   - Track backup frequency

### Supported Backup Solutions

- AWS S3
- Azure Blob Storage
- Google Cloud Storage
- Backblaze B2
- Local network drives
- External drives

## Usage

1. Configure backup locations
2. Set verification schedule
3. Run integrity checks
4. Test sample restores
5. Review verification reports
6. Export for compliance evidence

## Configuration

```yaml
backup_locations:
  - name: Production Database
    type: s3
    bucket: prod-backups
    schedule: daily

  - name: File Server
    type: network_drive
    path: //nas/backups
    schedule: weekly

verification:
  sample_size: 10%
  test_restore: true
  hash_algorithm: sha256

alerts:
  email: admin@example.com
  slack_webhook: https://hooks.slack.com/...
```

## SOC 2 Requirements (CC7.5)

- Regular backup testing
- Restore capability verification
- Backup age monitoring
- Integrity validation
- Documentation and evidence

## Reports

Generate reports showing:
- Last verification date
- Success/failure rates
- Files tested
- Issues found
- Restore test results

## Scheduling

```bash
# Daily verification at 2 AM
schedule: "0 2 * * *"

# Weekly full restore test
restore_test_schedule: "0 3 * * 0"
```
