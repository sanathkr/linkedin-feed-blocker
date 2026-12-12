# Publishing to the Chrome Web Store

## Your steps (only you can do these)

1. **Make the repo public** when you're ready: GitHub → repo → Settings → General → Danger Zone → Change visibility.
2. **Register as a Chrome Web Store developer** at https://chrome.google.com/webstore/devconsole
   - Pick the Google account carefully: the publisher email can't be changed later.
   - Accept the developer agreement and pay the one-time US$5 registration fee.
   - Fill in the account tab (publisher name, contact email, which you must verify). As an individual giving away a free extension, declare yourself a **non-trader** if asked.
3. **Build the zip:** `sh scripts/package.sh` → `dist/calm-feed-<version>.zip`.
4. **Upload:** Developer Dashboard → **New item** → upload the zip.
5. **Fill in the tabs** with the copy and images in `store/listing.md`. The repo URLs are already filled in.
6. **Submit for review.** Small extensions with one permission usually clear review in a few days. You'll get an email when it's live.
7. Put the store link in `README.md` (the "Install" section).

## Shipping an update

1. Change the code and bump `"version"` in `extension/manifest.json` (it must be higher than the published one).
2. `sh scripts/package.sh`
3. Dashboard → your item → **Package** → Upload new package → **Submit for review**.

Chrome installs updates for everyone automatically once the review passes.
