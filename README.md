# Calm Feed for LinkedIn

A small Chrome extension that hides the LinkedIn home feed and shows a calm picture in its place. Messaging, notifications, your network, jobs and every other LinkedIn page keep working as normal.

![Screenshot](docs/screenshot.png)

## What it does

- On the home feed (`/feed/`, `/feed/foryou/`, `/feed/following/` …) it hides the posts, the feed tabs and both side panes, and shows a "Breathe. The feed can wait." card with links to Messages, Notifications, Network and Jobs.
- Links to a single post (`/feed/update/…`) still open, so posts people send you are readable.
- The top bar, notification badges and messaging pop-up are never touched.
- Each time you land on the feed it shows, in bold, how long it's been since your last visit and which visit of the day this is. Come back within 4 hours and the calm copy switches to a firmer nudge to leave.
- A toolbar switch turns blocking on or off.

LinkedIn is a single-page app, so the extension watches for in-page navigation and DOM changes and keeps the feed hidden as you move around.

## Privacy

The extension collects nothing, sends nothing and has no server. It stores one setting (on/off) in Chrome sync storage, and the times you opened the feed over the last 7 days in local storage on your computer (used only for the return-visit timer). See [PRIVACY.md](PRIVACY.md).

## Install

It isn't on the Chrome Web Store, so install it from this repo:

1. Download it: **Code → Download ZIP** above (then unzip), or `git clone https://github.com/sanathkr/linkedin-feed-blocker`.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the `extension` folder.

To update, download or `git pull` again, then click the reload icon on the extension in `chrome://extensions`.

## When LinkedIn changes its layout

LinkedIn ships new page structures fairly often. The selectors live in `extension/block.css` (what to hide) and `extension/content.js` (which pages count as the feed, and where the calm card goes). If posts reappear, open an issue or a pull request with the new selector.

## License

Apache License 2.0 (see [LICENSE](LICENSE)). Not affiliated with or endorsed by LinkedIn. It changes how LinkedIn looks in your own browser, which LinkedIn's User Agreement may not permit; use it at your own discretion. LinkedIn is a trademark of LinkedIn Corporation.
