/**
 * News Reader Free - Background Script
 * Monitors active tabs and changes the extension icon based on domain
 */

// Define your target domains
const TARGET_DOMAINS = [
    {
        target : 'lesoir.be',
        icons : {
            48: "icons/icon-lesoir-48.png",
            96: "icons/icon-lesoir-96.png"
        },
    },
    {
        target : 'trends.levif.be',
        icons : {
            48: "icons/icon-trends-tendance-48.png",
            96: "icons/icon-trends-tendance-96.png"
        },
    }
];

/**
 * Check if the URL matches a specific domain
 */
function isTargetDomain(url) {
    if (!url) return null;

    try {
        const hostname = new URL(url).hostname;

        for (const domain of TARGET_DOMAINS) {
            // Match exact domain or subdomains (e.g., www.lesoir.be matches lesoir.be)
            if (hostname === domain.target || hostname.endsWith('.' + domain.target)) {
                return domain.icons;
            }
        }

        return null;
    } catch (e) {
        return null;
    }
}

/**
 * Update the extension icon based on whether we're on a target domain
 */
function updateIcon(tabId, url) {

  const icons = isTargetDomain(url);

  if (icons) {
    // Specific site icons
    browser.browserAction.setIcon({
      tabId: tabId,
      path: icons
    });

    // browser.browserAction.setTitle({
    //   tabId: tabId,
    //   title: "News Reader Free (Active)"
    // });
  } else {
    // General icons
    browser.browserAction.setIcon({
      tabId: tabId,
      path: {
        48: "icons/icon-48.png",
        96: "icons/icon-96.png"
      }
    });

    // browser.browserAction.setTitle({
    //   tabId: tabId,
    //   title: "News Reader Free (Inactive - not on target site)"
    // });
  }
}

/**
 * Listen for tab updates (URL changes, page loads)
 */
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only update when the URL changes or page completes loading
  if (changeInfo.url || changeInfo.status === 'complete') {
    updateIcon(tabId, tab.url);
  }
});

/**
 * Listen for tab activation (switching between tabs)
 */
browser.tabs.onActivated.addListener((activeInfo) => {
  browser.tabs.get(activeInfo.tabId).then((tab) => {
    updateIcon(activeInfo.tabId, tab.url);
  });
});

/**
 * Initialize icon for all existing tabs when extension loads
 */
browser.tabs.query({}).then((tabs) => {
  tabs.forEach((tab) => {
    updateIcon(tab.id, tab.url);
  });
});
