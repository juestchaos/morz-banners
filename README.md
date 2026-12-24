# Banners

A native Morz plugin (Native SDK 1, zero dependencies) that adds customizable image / video banners, page icons and effects to your notes.

> Version **0.6.10** · Plugin ID `morz-banners` · Category `appearance`

[中文说明](./README.zh.md)

## Features

- **Banner sources**: vault image paths, `![[image]]` / `![](...)` Markdown images, `http(s)` image and video URLs, keyword search (Pexels / Unsplash / Pixabay / Flickr with your own API keys), folder rules with image shuffle.
- **Resize & focus**: drag the bottom handle to resize the banner height (desktop and touch); drag the banner to set the focal point (`banner-x` / `banner-y`).
- **Page icon**: emoji, text, vault image path, `![[image]]` or URL. 536 built-in emojis in 8 groups with search filtering; click the icon to pick; align left / right; horizontal offset from the banner edge; drag to fine-tune the offset; drag the corner handle to resize.
- **Works with Morz "Show inline title"**: the page icon and the inline title share one row (icon left, or right when aligned right). Without the host inline title, the plugin renders the note file name as the page title.
- **Side panel**: a single-page grouped panel (Source / Position & Style / Page Icon / Folder Rules / Tools & Diagnostics). Values stay in place while editing; the panel follows the active note and auto-selects the source group (vault gallery, URL or keyword) from the note's banner.
- **Styling**: border radius, fade, display mode (cover / contain / auto), repeat, alignment, max width, title color, fade-in animation and 14 particle/confetti presets.
- **Extra views**: render diagnostics, clean reading and folder rules.
- **Persistence**: layout and icon settings are stored in note frontmatter, so they follow the note across devices.

## Installation

- **Morz plugin marketplace**: open Settings → Third-party plugins → Marketplace and search for **Banners**. This repository carries the `morz-plugin` topic and is picked up by the Morz community registry automatically.
- **From GitHub**: use "Install from repository…" in Morz and enter `juestchaos/morz-banners`; the client installs the pinned release tag.
- **Manual**: copy `manifest.json`, `main.js` and `styles.css` into `<appDataDir>/plugins/morz-banners/`, restart Morz and enable the plugin.

## Usage

Open the panel from the ribbon button **Banners 面板**, the command `Banners：打开面板`, or the editor context menu. Pick a source in **Source**, tweak sliders in **Position & Style**, or drag the banner / page icon directly in the note.

### Frontmatter fields

| Field | Description |
| --- | --- |
| `banner` | Banner source: path, `![[...]]`, `![](...)`, URL or keyword |
| `banner-height` | Banner height in px |
| `banner-x` / `banner-y` | Focal point in percent (0–100) |
| `banner-display` | `cover` / `contain` / `auto` |
| `banner-repeat` | Tile the image |
| `banner-align` | `center` / `left` / `right` |
| `banner-max-width` | Max width in px or `readable` |
| `banner-fade` | Fade strength (-100 to 100) |
| `banner-radius` | Corner radius in px |
| `banner-inline-title-color` | Inline title color |
| `banner-confetti` | Effect preset name (`snow`, `leaves`, `fireworks`, …) |
| `banner-shuffle` | Shuffle inside a folder rule |
| `content-start` | Content start offset (gap is capped at 32px) |
| `page-icon` | Page icon: emoji, text, image path or URL |
| `page-icon-size` | Page icon size (20–240, default 48) |
| `page-icon-offset` | Horizontal offset from banner edge (0–600, default 16) |

Notes without `page-icon` fall back to the legacy `icon` / `icon-image` fields.

## Permissions & Network

Declared permissions: `vault:read`, `vault:write`, `workspace`, `editor:insert`, `editor:direct`, `editor:highlight`, `views`, `settings`, `http`.

- Vault writes only happen through `ctx.vault.setFrontmatter` when you change banner / icon / style parameters.
- Network requests occur only when (1) you configure an API key and search images by keyword on Pexels / Unsplash / Pixabay / Flickr, or (2) a note references an `http(s)` media URL.
- No telemetry, no note content sent to third parties; unsafe protocols (`javascript:`, `file:`, …) are rejected.

## Development

```bash
node --check main.js
node .workbuddy/tests/v0.6.10-smoke.js           # desktop smoke test (mock ctx + light DOM)
node .workbuddy/tests/v0.6.10-smoke.js --mobile  # mobile smoke test
```

`CSS_TEXT` inside `main.js` must stay line-for-line identical to `styles.css` (fallback when host CSS injection is unavailable).

## Changelog

### 0.6.10

- Gallery thumbnails now resolve once per path: prefer host-managed `ctx.vault.resourceUrl` (cached and reclaimed by the host, never revoked by the plugin), fall back to a single `readBlob` + `URL.createObjectURL` per path only when `resourceUrl` is unavailable.
- Thumbnail loading is queued with a global concurrency cap of 6 and back-fills each `<img>` in place; filtering, sorting and selecting cards no longer rebuild the grid or re-issue reads. Fallback blob URLs are released on `deactivate`.

### 0.6.9

- First public release (feature baseline of internal v2.3).
- Cleanup: removed `pixel-banner` class / CSS and `pixel-banner-flag-color` alias; dropped dead settings such as `hidePixelBannerFields`, legacy banner-icon fields and unused `.pb-banner-preview` CSS, dead functions and variables.
- 536 built-in emojis with keyword search; panel auto-selects the source group per note; refined scrollbars.
- Manifest now includes `nameI18n`, `descriptionI18n`, `category`, `minAppVersion`, `icon` and `homepage`; version unified at `0.6.9`.

## Credits

Feature design is inspired by the Pixel Banner plugin for Obsidian. This project is an independent implementation for the Morz Native SDK.
