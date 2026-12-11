# Barakah Hisab — website

Static site for https://barakahhishab.github.io/ (GitHub Pages). Files:

- `index.html` — home page (features, app preview, APK download, FAQ)
- `privacy.html` — privacy policy (Bangla + English). Needed for the Google Play listing.
- `404.html`, `sitemap.xml`, `robots.txt`
- `style.css`, `script.js`
- `assets/` — `logo.png`, `logo.svg`, `app-screen-1..4.jpg` (screenshots used on the page), `app-screen-5.jpg` (spare)

## Releasing a new app version

1. Build the signed APK with GitHub Actions in the app repository and download the artifact.
2. Rename the file to **`Barakah-Hisab.apk`** and upload it to `assets/` here (replace the old file).
3. Update the version text: in `index.html` search for `1.7.1` (the `softwareVersion` line and the `dl-meta` list) and change both.
4. Commit. GitHub Pages republishes in about a minute.

## Before submitting to Google Play

- Privacy policy URL to enter in Play Console: `https://barakahhishab.github.io/privacy.html`
- Add a contact email to the "Contact" section of `privacy.html` if you want one (it currently links to the GitHub profile).
- If the app later gets login or cloud backup, update `privacy.html` first.

## Languages

The site is bilingual (Bangla / English). It picks the language automatically (Bangla if the visitor's browser language is Bangla, the region is Bangladesh, or the time zone is Asia/Dhaka; otherwise English) and has a language button in the header. The choice is remembered in the browser.

To edit text: every translated element has its Bangla text inside the tag and the English text in a `data-en="..."` attribute. Change both when you edit a sentence. `privacy.html` has the two languages in separate blocks (`lang-bn` and `lang-en`).
