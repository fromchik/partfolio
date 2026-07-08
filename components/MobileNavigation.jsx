'use client';

import { useEffect } from 'react';

export default function MobileNavigation() {
  useEffect(() => {
    const button = document.querySelector('.hamburger');
    
    if (!button) return undefined;

    // Fix 1: Ensure overlay height is always 100vh instead of full page scroll height
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
          const target = mutation.target;
          if (target.style.height && target.style.height !== '100vh' && target.style.display !== 'none') {
            target.style.height = '100vh';
          }
        }
      });
    });

    const observeOverlays = () => {
      document.querySelectorAll('.w-nav-overlay').forEach(overlay => {
        observer.observe(overlay, { attributes: true });
        // Apply immediately if already open
        if (overlay.style.display !== 'none' && overlay.style.display !== '') {
          overlay.style.height = '100vh';
        }
      });
    };
    
    observeOverlays();
    
    // Sometimes Webflow JS adds the overlay after a delay, so observe the body for new overlays
    const bodyObserver = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.addedNodes.length) {
          observeOverlays();
        }
      });
    });
    bodyObserver.observe(document.body, { childList: true });

    // Fix 2: Close menu on link click using native Webflow JS trigger
    const handleDocumentClick = (event) => {
      if (event.target.closest('.nav-menu a')) {
        // If menu is open, click the hamburger to close it natively
        if (button.classList.contains('w--open')) {
          button.click();
        }
      }
    };

    // Close on Escape
    const handleKeyDown = (event) => {
      if ((event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27) && button.classList.contains('w--open')) {
        button.click();
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      observer.disconnect();
      bodyObserver.disconnect();
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}

