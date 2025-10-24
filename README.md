# News Reader Liberated - Firefox Extension

**Version 1.0.1**

A Firefox extension that liberates on-page article content through minimal CSS/JS adjustments, improving readability on supported publications (lesoir.be, trends.levif.be) with dynamic icon feedback.

## Features

- **📰 Content liberation** - Reveals article text already present in the page with small style/script tweaks
- **🔄 Dynamic icon system** - Site-specific icons indicate when the extension is active
- **⚡ Smart domain detection** - Matches exact domains and subdomains (e.g., www.lesoir.be)
- **🔍 Real-time adjustments** - Responds to dynamic UI changes with MutationObserver
- **🛡️ Minimal permissions** - Only `activeTab` and `tabs`
- **🔧 Easy to extend** - Simple pattern for adding publications

## File Structure

```
news-reader-liberated/
├── manifest.json              # Extension configuration
├── background.js             # Tab monitoring & dynamic icon management
├── scripts/
│   ├── content-lesoir.js    # lesoir.be content adjustments
│   └── content-trends.js    # trends.levif.be content adjustments
├── icons/                    # Extension icons (48px & 96px variants)
│   ├── icon-48.png          # Default extension icon
│   ├── icon-96.png          # Default extension icon
│   ├── icon-lesoir-*.png    # lesoir.be specific icons
│   └── icon-trends-*.png    # trends.levif.be specific icons
├── .web-ext-config.cjs      # Mozilla signing credentials (gitignored)
├── .gitignore               # Git ignore rules
├── CHANGELOG.md             # Version history and development process
└── README.md                # This file
```

## Installation

### Option 1: Temporary Installation (Development/Testing)

1. Open Firefox and navigate to `about:debugging`
2. Click **"This Firefox"** in the left sidebar
3. Click **"Load Temporary Add-on..."**
4. Navigate to this extension's directory and select the `manifest.json` file
5. The extension will be loaded and active until Firefox restart

### Option 2: Permanent Installation (Signed Extension)

**Prerequisites:**
- Install web-ext: `npm install -g web-ext`
- Get Mozilla API credentials from [addons.mozilla.org](https://addons.mozilla.org/developers/addon/api/key/)

**Steps:**
1. Configure signing credentials in `.web-ext-config.cjs`
2. Run: `web-ext sign --channel=unlisted`
3. Install the signed `.xpi` from `web-ext-artifacts/` folder
4. Works on regular Firefox (no Developer Edition needed)

### Option 3: Pre-built Extension

> **⚠️ Security Note:** Only install .xpi files from trusted sources. This extension modifies webpage content and should be reviewed before installation.

If a signed `.xpi` file is provided:
1. Download the `.xpi` file
2. Open Firefox and go to `about:addons`
3. Click the gear icon → **"Install Add-on From File..."**
4. Select the downloaded `.xpi` file
5. Confirm installation when prompted

## Supported Sites

### 🗞️ lesoir.be
- **Hides intrusive layers** and restores the natural article flow
- **Expands truncated sections** so text remains readable
- **Icon:** Custom lesoir.be-branded icon when active

### 📈 trends.levif.be
- **Dismisses promotional overlays** and restores normal scrolling
- **Maintains page usability** with light-touch style fixes
- **Icon:** Custom trends-branded icon when active

## How It Works

### Dynamic Icon System
The extension icon changes based on your current domain:
- **Default icon** - On unsupported sites
- **Site-specific icon** - On lesoir.be or trends.levif.be
- **Visual feedback** - Instantly see if the extension is active

### Reader Experience Enhancements
- **Non‑invasive CSS/DOM adjustments** applied after content is present in the page
- **MutationObserver** monitors dynamic UI and applies minimal fixes
- **Periodic refresh** as a fallback (every 5 seconds)
- **Multiple triggers** on page load, DOM ready, and content changes
- **No network interception** and no account/session manipulation

## Adding New Sites

To extend support to additional news sites:

1. **Create content script** (e.g., `scripts/content-newsite.js`)
2. **Add to manifest.json:**
```json
{
  "matches": ["*://*.newsite.com/*"],
  "js": ["scripts/content-newsite.js"],
  "run_at": "document_idle"
}
```
3. **Update background.js** with new domain and icons
4. **Add site-specific icons** to `icons/` folder

## Development

### Building & Testing

Create a `web-ext-config.cjs` file in the root directory with your Mozilla API credentials:

```javascript
module.exports = {
  sign: {
    apiKey: "YOUR_API_KEY",
    apiSecret: "YOUR_API_SECRET",
    channel: "unlisted"
  }
};
```

```bash
# Install web-ext globally
npm install -g web-ext

# Test extension in temporary Firefox instance
web-ext run

# Sign for production (requires Mozilla API credentials)
web-ext sign --channel=unlisted
```

### Debugging
- Use `about:debugging` for temporary installation
- Check Browser Console (Ctrl+Shift+J) for extension logs
- Use DevTools to inspect DOM changes and test selectors

## Technical Details

- **Manifest Version:** 2 (Firefox standard)
- **Minimum Firefox:** 58.0+
- **Permissions:** `activeTab`, `tabs`
- **Extension ID:** `news-reader-liberated@example.com`
- **Content Script Timing:** `document_idle`

## Version History

See [CHANGELOG.md](CHANGELOG.md) for detailed version history and development process.

## License

This project is provided as-is for educational purposes. Use responsibly and respect website terms of service.
