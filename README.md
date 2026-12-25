# Chala's Journey — Official Social Networks

A responsive personal social-media contact page, ready for GitHub Pages. It uses plain HTML, CSS and JavaScript; no build tools are required.

## Included
- Facebook, TikTok, Instagram, personal Telegram, GLOBEXT community and email links
- Social counts supplied: Facebook 3K (shown neutrally as 3K), TikTok 1.6K followers, GLOBEXT 180 members
- Share button (uses the device's native share sheet when supported)
- Copy website link button
- QR code generated from the current page URL, with a download button
- Responsive mobile-friendly layout and custom favicon

## Add your profile photo
1. Put your portrait photo in the `assets` folder.
2. Name it `profile.jpg`.
3. In `index.html`, find `src="assets/profile-placeholder.svg"` and change it to `src="assets/profile.jpg"`.

## Social details currently included
- Facebook: https://www.facebook.com/chala.girma.14855
- TikTok: https://www.tiktok.com/@caalaag625
- Instagram: https://www.instagram.com/chalagirma6265/
- Personal Telegram: https://t.me/Chala625
- GLOBEXT Telegram: https://t.me/GlobexT
- Email: chalagirma6265@gmail.com

Counts are display text and must be updated manually when they change. Facebook is shown as 3K without labeling it friends or followers because that distinction has not been confirmed.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder (including `assets`) to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Open the published GitHub Pages URL. The QR code will encode that URL when the page loads.

The QR generator library and fonts load from external CDNs, so an internet connection is needed for those enhancements. The social links themselves work independently.
