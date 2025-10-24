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
    const paywallModal = document.getElementById('paywall-modal');
    if (paywallModal) {
        paywallModal.remove();
    }

    // Scroll for 1 px if no `is-locked` class
    if (!document.body.classList.contains('is-locked')) {
        window.scrollBy(0, 1);
    }

    // Remove scrolling lock
    const isLocked = document.querySelectorAll('.is-locked');
    isLocked.forEach(el => {
        el.style.overflow = 'auto';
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
