# Changelog - News Reader Liberated

All notable changes to this Firefox extension project are documented in this file.

## [1.0.1] - 2024-10-24

### Fixed
- **Critical Bug Fix**: Fixed `isTargetDomain()` function that was causing extension corruption
  - Replaced `forEach` with `for...of` loop to enable proper early return
  - Fixed undefined variable reference (`icons` → `domain.icons`)
  - Added explicit `return null` for no-match cases
- **Domain Matching**: Enhanced subdomain support
  - Now matches both exact domains and subdomains (e.g., `www.lesoir.be` matches `lesoir.be`)
  - Fixed issue where `lesoir.be` wasn't working due to `www.` prefix

### Changed
- Updated extension ID from `info@news-reader-liberated.com` to `news-reader-liberated@example.com`
- Bumped minimum Firefox version from 57.0 to 58.0
- Cleaned up console logging (removed debug statements)
- Improved console message formatting ("enjoy reading" → "Enjoy reading")

### Security
- Added `.web-ext-config.cjs` to `.gitignore` to protect API credentials
- Set up Mozilla Add-on signing configuration for self-distribution

## [1.0.0] - 2024-10-24

### Added
- **Core Extension Structure**
  - `manifest.json` with Manifest V2 configuration
  - Background script for dynamic icon management
  - Content scripts for paywall bypass functionality
  - Extension icons (48px and 96px variants)

- **Target Site Support**
  - **lesoir.be**: Removes `.qiota`, `r-pub`, `r-mini-panel` elements and unlocks paywall content
  - **trends.levif.be**: Removes paywall modals and scroll locks

- **Dynamic Icon System**
  - Changes extension icon based on current domain
  - Site-specific icons for supported domains
  - Fallback to default icon for unsupported sites

- **Content Script Features**
  - DOM manipulation to remove paywall elements
  - MutationObserver for dynamic content handling
  - Periodic cleanup (5-second intervals)
  - Multiple trigger points (DOMContentLoaded, window.load, immediate)

- **Browser Integration**
  - Tab update monitoring for icon changes
  - Tab activation handling
  - Initialization for existing tabs on extension load

### Technical Details
- **Permissions**: `activeTab`, `tabs`
- **Content Script Injection**: `document_idle` timing
- **Browser Compatibility**: Firefox 58.0+
- **Extension ID**: `news-reader-liberated@example.com`

## Development Process

### Initial Setup
1. Created basic extension structure with manifest.json
2. Implemented background script for tab monitoring
3. Added content scripts for paywall bypass functionality
4. Set up dynamic icon system based on visited domains

### Bug Fixes & Debugging
1. **Extension Corruption Issue**
   - Identified syntax error in `isTargetDomain()` function
   - Fixed `forEach` return issue preventing proper execution
   - Resolved undefined variable references

2. **Domain Matching Problems**
   - Discovered exact matching was failing for subdomains
   - Enhanced matching logic to support `www.` prefixes
   - Added debug logging to troubleshoot matching issues

3. **Mozilla Signing Setup**
   - Configured web-ext tool for add-on signing
   - Set up API credentials for self-distribution
   - Added security measures to protect credentials

### Testing & Validation
- Tested extension loading in Firefox debugging mode
- Verified icon changes on target domains
- Confirmed paywall bypass functionality
- Validated extension signing process

### Code Quality
- Removed debug console statements for production
- Improved code formatting and consistency
- Added proper error handling
- Enhanced documentation and comments

## Installation Methods

### Development/Testing
- Load as temporary add-on via `about:debugging`
- Select `manifest.json` file directly

### Production
- Sign via Mozilla's web-ext tool: `web-ext sign`
- Install signed `.xpi` file in regular Firefox
- No need for Firefox Developer Edition

## Files Structure
```
├── manifest.json              # Extension configuration
├── background.js             # Tab monitoring & icon management
├── icons/                    # Extension icons
├── scripts/
│   ├── content-lesoir.js    # lesoir.be paywall bypass
│   └── content-trends.js    # trends.levif.be paywall bypass
├── .web-ext-config.cjs      # Mozilla signing credentials
├── .gitignore               # Git ignore rules
└── CHANGELOG.md             # This file
```

## Future Enhancements
- Support for additional news sites
- Improved paywall detection algorithms
- User configuration options
- Performance optimizations