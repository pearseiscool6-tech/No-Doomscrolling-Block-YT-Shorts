# YouTube Shorts Doomscroll Blocker

A lightweight, Manifest V3 Chromium extension that blocks vertical scrolling, swiping, and navigation buttons on YouTube Shorts to prevent continuous scrolling.

## Features

- **Navigation Interception:** Disables mouse wheel, trackpad swipes, and keyboard arrows (`ArrowUp`, `ArrowDown`, `PageUp`, `PageDown`) specifically on `/shorts/` pages.
- **UI Modification:** Dynamically hides native up/down navigation overlay buttons on the YouTube Shorts interface.
- **Targeted Scope:** Operates exclusively on YouTube Shorts URLs without impacting regular YouTube video playback or main feed scrolling.
- **SPA Compatibility:** Uses MutationObserver to remain active during YouTube's internal single-page application (SPA) transitions without requiring full page reloads.

## Installation (Manual Dev Mode)

1. Clone or download this repository to your local machine.
2. Open your Chromium-based browser (Brave, Chrome, Edge, Vivaldi, etc.).
3. Navigate to the extensions management page:
   - Brave: `brave://extensions/`
   - Chrome: `chrome://extensions/`
4. Toggle **Developer mode** (usually found in the top-right corner) to **ON**.
5. Click the **Load unpacked** button (usually in the top-left corner).
6. Select the folder containing the repository files (ensure `manifest.json` is in the root of the selected directory).

## Repository Structure

- `manifest.json`: Extension metadata, content script definitions, and permissions.
- `content.js`: Main JavaScript payload handling DOM observation and scroll/event interception.
- `styles.css`: CSS injection rules used to hide native layout navigation elements.

## License

MIT License. Feel free to use and modify.