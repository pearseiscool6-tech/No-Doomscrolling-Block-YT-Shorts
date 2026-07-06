/**
 * YouTube Shorts Doomscroll Blocker - Content Script
 * Implements Manifest V3 compliant interception for SPA architecture.
 */

(function () {
    'use strict';

    // Helper to check if the user is currently looking at a YouTube Short
    function isShortsUrl() {
        return window.location.pathname.startsWith('/shorts/');
    }

    /**
     * 1. EVENT INTERCEPTION (Scroll, Trackpad, Keyboard)
     */

    // Intercept Mouse Wheel & Trackpad Scrolling
    window.addEventListener('wheel', function (event) {
        if (isShortsUrl()) {
            // Stop the default scroll action that triggers the next Short
            event.preventDefault();
            event.stopPropagation();
        }
    }, { passive: false, capture: true });

    // Intercept Touch-based Swiping (for mobile emulation/touchscreen laptops)
    let touchStartY = 0;
    window.addEventListener('touchstart', function (event) {
        if (isShortsUrl() && event.touches.length === 1) {
            touchStartY = event.touches[0].clientY;
        }
    }, { passive: true, capture: true });

    window.addEventListener('touchmove', function (event) {
        if (isShortsUrl() && event.touches.length === 1) {
            const touchEndY = event.touches[0].clientY;
            const deltaY = touchStartY - touchEndY;

            // If user is trying to swipe vertically, block it
            if (Math.abs(deltaY) > 10) {
                event.preventDefault();
                event.stopPropagation();
            }
        }
    }, { passive: false, capture: true });

    // Intercept Keyboard Navigation (ArrowUp, ArrowDown, PageUp, PageDown, Spacebar scroll)
    window.addEventListener('keydown', function (event) {
        if (!isShortsUrl()) return;

        // Block elements that would skip to the next video
        const blockedKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'];
        
        // Prevent Spacebar from scrolling down (while preserving video pause functionality if focused)
        if (event.key === ' ' && document.activeElement === document.body) {
            event.preventDefault();
            // Optional: Toggle video play/pause manually if space bar is swallowed
            const video = document.querySelector('ytd-shorts video');
            if (video) { video.paused ? video.play() : video.pause(); }
            return;
        }

        if (blockedKeys.includes(event.key)) {
            event.preventDefault();
            event.stopPropagation();
        }
    }, { capture: true });


    /**
     * 2. DYNAMIC DOM MANIPULATION (SPA Support)
     * YouTube reuses elements. We aggressively remove or disable the internal 
     * 'next' buttons whenever the DOM updates.
     */
    function blockNavButtons() {
        if (!isShortsUrl()) return;

        // Target the specific button components YouTube uses for shifting Shorts
        const selectors = [
            '#navigation-button-up', 
            '#navigation-button-down',
            'ytd-shorts-player-controls'
        ];

        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                if (el) {
                    el.style.setProperty('display', 'none', 'important');
                    el.style.setProperty('pointer-events', 'none', 'important');
                }
            });
        });
    }

    // Set up a MutationObserver to continuously watch for YouTube's dynamic page re-renders
    const observer = new MutationObserver((mutations) => {
        if (isShortsUrl()) {
            blockNavButtons();
        }
    });

    // Start observing once the document body becomes available
    function initObserver() {
        if (document.body) {
            observer.observe(document.body, { childList: true, subtree: true });
            blockNavButtons();
        } else {
            setTimeout(initObserver, 50);
        }
    }
    initObserver();

    // Hook into YouTube's custom SPA navigation lifecycle events
    window.addEventListener('yt-navigate-finish', () => {
        if (isShortsUrl()) {
            blockNavButtons();
        }
    });
})();