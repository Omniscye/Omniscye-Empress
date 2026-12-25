# Omniscye / Empress Studio

A responsive portfolio of active Omniscye R.E.P.O. mods plus recent Empress Shorts.

- Source: official R.E.P.O. Thunderstore package API; deprecated packages are excluded.
- Download statistics sum all versions of each active package.
- Video views are a dated snapshot, not live predictions. No download URLs are asserted for Shorts whose descriptions do not provide them.
- Mod search, category filters, download links, version numbers and video sorting work without an external web service.

## Publish
The source is hosted in the public `Omniscye/Omniscye-Empress` repository. The published URL is https://omniscye.github.io/Omniscye-Empress/. In Settings → Pages, set Source to GitHub Actions. Run the **Publish Empress portfolio** workflow. The workflow refreshes the active mod catalog daily and publishes the static files. If GitHub Actions is unavailable, choose Deploy from a branch → main / root instead; the checked-in catalog works as a dated snapshot.

## Preview and maintain
Open `index.html` locally or serve with `python -m http.server 8000`. Update the mod catalog using `python3 scripts/refresh.py`. The video list and captured view counts are in `catalog.js`; use the public channel to update them manually. No private API keys, trackers or user data are needed.
