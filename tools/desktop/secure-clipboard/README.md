# SecureClipboard

Compliance screenshot and evidence capture tool with built-in annotation and security features.

## Features

- 📸 Secure screenshot capture
- ✏️ Built-in annotation tools
- 🔐 Automatic watermarking
- 📝 Metadata tagging
- 🗂️ Organized evidence library
- ☁️ Cloud sync support
- 🔒 Local encryption

## Installation

### macOS
```bash
brew install --cask lowerplane-clipboard
```

### Windows
```powershell
winget install LowerPlane.SecureClipboard
```

### Linux
```bash
# Download AppImage
wget https://releases.lowerplane.com/secure-clipboard-latest.AppImage
chmod +x secure-clipboard-latest.AppImage
./secure-clipboard-latest.AppImage
```

## Features

### Screenshot Capture

- **Hotkey support**: Cmd+Shift+4 (macOS), Win+Shift+S (Windows)
- **Capture modes**: Full screen, window, region
- **Auto-save**: Organized by date and tag
- **Format support**: PNG, JPG, PDF

### Annotation Tools

- Text boxes with custom fonts
- Arrows and shapes
- Highlighter
- Blur sensitive data
- Redaction tool
- Custom stamps

### Metadata

Automatic capture:
- Timestamp
- User
- Hostname
- Application
- Tags
- Custom notes

### Security Features

- Automatic watermarking
- Local AES-256 encryption
- Access controls
- Tamper detection
- Audit trail

## Usage

1. Launch SecureClipboard
2. Press hotkey to capture screenshot
3. Annotate as needed
4. Add tags and notes
5. Save to evidence library
6. Sync to cloud storage (optional)

## Configuration

```json
{
  "hotkey": "Cmd+Shift+4",
  "auto_watermark": true,
  "watermark_text": "Company Confidential",
  "save_location": "~/Evidence/Screenshots",
  "encrypt_local": true,
  "sync_enabled": false
}
```

## Compliance Use Cases

- Security control evidence
- Access review screenshots
- Configuration proofs
- Training completion
- Policy acknowledgments
- Incident documentation

## Environment

Settings stored in:
- macOS: `~/Library/Application Support/secure-clipboard/`
- Windows: `%APPDATA%/secure-clipboard/`
- Linux: `~/.config/secure-clipboard/`
