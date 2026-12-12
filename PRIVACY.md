# Privacy policy: Calm Feed for LinkedIn

_Last updated: December 2026_

Calm Feed for LinkedIn does not collect, store, transmit, sell or share any personal or browsing data.

- **What runs:** a content script on `https://www.linkedin.com/*` that hides feed elements on the page with CSS and adds a static card. It does not read your messages, profile, posts or any other page content beyond finding the feed element to hide.
- **What is stored:** a single on/off setting, saved with `chrome.storage.sync` so it follows your Chrome profile. It never leaves Google's Chrome sync.
- **Network:** the extension makes no network requests and loads no remote code. The picture is drawn inside the extension.
- **Third parties:** none. No analytics, no tracking, no ads.

The full source code is public in this repository so anyone can check the above.

Questions: open an issue on the GitHub repository.
