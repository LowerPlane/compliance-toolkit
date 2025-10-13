# Compliance Desktop

Desktop application for automated evidence collection and system monitoring.

## Features

- 📸 Automated screenshot capture
- 📋 System information collection
- 🔒 Local encryption of evidence
- ☁️ Cloud sync capabilities
- ⏰ Scheduled evidence collection
- 📊 Evidence dashboard

## Installation

### macOS
```bash
brew install --cask lowerplane-desktop
```

### Windows
```powershell
winget install LowerPlane.ComplianceDesktop
```

### Linux
```bash
# Download AppImage
wget https://releases.lowerplane.com/compliance-desktop-latest.AppImage
chmod +x compliance-desktop-latest.AppImage
./compliance-desktop-latest.AppImage
```

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for your platform
npm run build

# Build for specific platform
npm run build:mac
npm run build:win
npm run build:linux
```

## Usage

1. Launch the application
2. Configure evidence collection settings
3. Connect to your cloud storage
4. Enable automatic collection or collect manually
5. View collected evidence in the dashboard

## Configuration

Settings are stored in:
- macOS: `~/Library/Application Support/compliance-desktop/`
- Windows: `%APPDATA%/compliance-desktop/`
- Linux: `~/.config/compliance-desktop/`
