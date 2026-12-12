# Calm Feed for LinkedIn

A small Chrome extension that hides the LinkedIn home feed and shows a calm picture in its place. Messaging, notifications, your network, jobs and every other LinkedIn page keep working as normal.

![Screenshot](store/screenshot-1.png)

## What it does

- On the home feed (`/feed/`, `/feed/foryou/`, `/feed/following/` …) it hides the posts, the feed tabs and both side panes, and shows a "Breathe. The feed can wait." card with links to Messages, Notifications, Network and Jobs.
- Links to a single post (`/feed/update/…`) still open, so posts people send you are readable.
- The top bar, notification badges and messaging pop-up are never touched.
- A toolbar switch turns blocking on or off.

LinkedIn is a single-page app, so the extension watches for in-page navigation and DOM changes and keeps the feed hidden as you move around.

## Privacy

The extension collects nothing, sends nothing and has no server. It stores one setting (on/off) in Chrome sync storage. See [PRIVACY.md](PRIVACY.md).

## Install

**From the Chrome Web Store:** _link coming once published._

**From source:**

1. Clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.

## When LinkedIn changes its layout

LinkedIn ships new page structures fairly often. The selectors live in `extension/block.css` (what to hide) and `extension/content.js` (which pages count as the feed, and where the calm card goes). If posts reappear, open an issue or a pull request with the new selector.

## Packaging for the store

```sh
./scripts/package.sh   # writes dist/calm-feed-<version>.zip
```

## License

Apache License 2.0 (see [LICENSE](LICENSE)). Not affiliated with or endorsed by LinkedIn. LinkedIn is a trademark of LinkedIn Corporation.
