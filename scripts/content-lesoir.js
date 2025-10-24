/**
 * News Reader Free - Content Script
 * This script runs on every webpage and can manipulate the DOM
 * to override JavaScript that might re-apply styles or show elements
 */

(function() {
  'use strict';

  // Function to remove unwanted elements
  function removeElements() {
    // Remove elements by class
    const quiotaElements = document.querySelectorAll('.qiota');
    quiotaElements.forEach(el => el.remove());

    const rPubElements = document.querySelectorAll('r-pub');
    rPubElements.forEach(el => el.remove());

    const rMiniPanelElements = document.querySelectorAll('r-mini-panel');
    rMiniPanelElements.forEach(el => el.remove());

    // Force visibility on paywall content
    const paywallReserve = document.querySelectorAll('.qiota_reserve');
    paywallReserve.forEach(el => {
        el.style.height = 'auto';
        el.style.overflow = 'auto';
        el.style.maxHeight = 'none';
    });
  }

  // Run immediately when script loads
  removeElements();

  console.log('Enjoy reading');

  // Run again after DOM is fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', removeElements);
  }

  // Run again after all resources are loaded
  window.addEventListener('load', removeElements);

  // Use MutationObserver to watch for dynamically added elements
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.addedNodes.length) {
        removeElements();
      }
    });
  });

  // Start observing the document for changes
  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true
  });

  // Periodically check and remove elements (backup method)
  setInterval(removeElements, 5000);
})();
