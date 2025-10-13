# AssetInventory

IT asset discovery and inventory management desktop application.

## Features

- 💻 Automatic device discovery
- 📋 Hardware inventory
- 📦 Software inventory
- 🔍 Network scanning
- 📊 Asset lifecycle tracking
- 🏷️ Asset tagging
- 📈 Deprecation tracking

## Installation

### macOS
```bash
brew install --cask lowerplane-assets
```

### Windows
```powershell
winget install LowerPlane.AssetInventory
```

### Linux
```bash
wget https://releases.lowerplane.com/asset-inventory-latest.AppImage
chmod +x asset-inventory-latest.AppImage
```

## Features

### Hardware Inventory

Collect information about:
- Computer name and model
- Serial number
- CPU and RAM
- Disk capacity
- Network interfaces
- Manufacturer and warranty

### Software Inventory

Track installed software:
- Operating system
- Installed applications
- Version numbers
- License keys (encrypted)
- Last update date
- EOL software detection

### Network Discovery

Discover devices on network:
- IP addresses
- MAC addresses
- Open ports
- Device types
- Manufacturer (via OUI lookup)

## Usage

### Local Inventory

```bash
# Scan local machine
asset-inventory scan --local

# Export to CSV
asset-inventory export --format csv
```

### Network Scan

```bash
# Scan network range
asset-inventory scan --network 192.168.1.0/24

# Scan specific IPs
asset-inventory scan --hosts 192.168.1.10,192.168.1.20
```

## Data Collected

```json
{
  "hostname": "LAPTOP-001",
  "type": "laptop",
  "manufacturer": "Dell",
  "model": "Latitude 7490",
  "serial_number": "ABC123",
  "owner": "john.doe@example.com",
  "location": "Office - 3rd Floor",
  "purchase_date": "2023-01-15",
  "warranty_expiry": "2026-01-15",
  "hardware": {
    "cpu": "Intel Core i7-8650U",
    "ram": "16GB",
    "disk": "512GB SSD"
  },
  "software": {
    "os": "macOS 14.1",
    "applications": [
      {"name": "Slack", "version": "4.35.0"},
      {"name": "Chrome", "version": "120.0"}
    ]
  }
}
```

## Compliance Use Cases

**SOC 2 CC6.8:**
- Asset tracking
- Authorized devices only
- Secure disposal
- Asset lifecycle management

**ISO 27001 A.8:**
- Asset inventory
- Asset ownership
- Acceptable use
- Return of assets

## Features

### Asset Lifecycle

Track asset status:
- Ordered
- Received
- Deployed
- In use
- Maintenance
- Retired
- Disposed

### Deprecation Alerts

Alerts for:
- Unsupported OS versions
- EOL software
- Warranty expiration
- Hardware refresh needed

### Reporting

Generate reports:
- Complete asset inventory
- Software licenses
- Hardware by age
- Deprecation forecast
- Security compliance

## Configuration

```yaml
inventory:
  schedule: weekly
  scan_local: true
  scan_network: true
  network_range: 192.168.1.0/24

data_collection:
  hardware: true
  software: true
  network: true
  users: true

export:
  format: csv
  location: ~/Documents/Inventory
  encrypt: true
```

## Integration

Sync with:
- ServiceNow CMDB
- Jira Asset Management
- Microsoft Endpoint Manager
- Jamf Pro (macOS)
- AWS Systems Manager

## Privacy

- No cloud uploads (unless configured)
- Encrypted local storage
- Access control
- Audit logging
