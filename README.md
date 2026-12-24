# EAFC SBC Presets

A Tampermonkey userscript that applies saved presets to the EA Sports FC Ultimate Team Squad Builder for squad-based SBCs.

Tested on the **FC 27 Companion web app**. This only supports SBCs that use Squad Builder; it does not support **Streamlined SBCs**, where eligible player items must meet an Item Score threshold instead of forming a full squad.

https://github.com/user-attachments/assets/ebc2398f-462b-4ffd-be27-5a3314e0c4fd

## What It Does

- **Define presets** for squad-based SBC challenges in `presets.js` (toggles, OVR ranges, filters)
- **Apply presets** with one click—automatically configures toggles, dropdowns, and OVR ranges
- **Auto-build**—automatically runs Build after applying a preset

## Requirements

- **Browser**: Chrome, Firefox, Edge, or any Chromium-based browser
- **Userscript manager**: One of the following:
  - [Tampermonkey](https://www.tampermonkey.net/) (recommended)
  - [Greasemonkey](https://www.greasespot.net/)
  - [Violentmonkey](https://violentmonkey.github.io/)
  - Any other userscript manager that supports `@require`, `@resource`, and `@grant`

> **Note**: Tested and verified working with **Tampermonkey on Microsoft Edge**. Other browsers/managers may work but are untested.

## Installation

### Step 1: Install Tampermonkey

Choose your browser and install Tampermonkey:

- **Chrome/Brave**: [Chrome Web Store - Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Edge**: [Microsoft Edge Add-ons - Tampermonkey](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Firefox**: [Firefox Add-ons - Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)

### Step 2: Give Tampermonkey Permission to Use Script

Follow [this guide](https://www.tampermonkey.net/faq.php?locale=en&q=Q209) on the Tampermonkley website to give Tampermonkey the necessary permissions to run user scripts

### Step 3: Install EAFC SBC Presets

Click this link to install (requires Tampermonkey to be installed):
[Install EAFC SBC Presets](https://raw.githubusercontent.com/BartJolling/eafc-sbc-presets/main/eafc-sbc-presets.user.js)

If you installed the old version, disable or remove it to avoid running both scripts.

Or manually:

1. Open Tampermonkey dashboard
2. Click **Create new script**
3. Copy the contents of `eafc-sbc-presets.user.js` from this repo
4. Paste into the editor
5. Save (Ctrl+S)

> **Note**: When you save, Tampermonkey will automatically download the following files:
>
> - `inject-some.js` (dependency injection library)
> - `core.js`, `presets.js`, `squad-builder-viewcontroller.js`, `challenge-details-view.js`, `challenges-viewcontroller.js`, and `eafc-sbc-presets.css` (this extension's resources)
>
> You can review the source code in this repository before installing.

### Step 4: Use It

1. Go to the [EA Sports FC Ultimate Team web app](https://www.ea.com/ea-sports-fc/ultimate-team/web-app)
2. Open a squad-based SBC
3. The challenge panel shows a **Use Squad Builder** split button
4. Use the dropdown half to pick a preset, or click the main button to open Squad Builder normally

## Features

- **12+ presets** covering common SBC challenges (5x 77+ Upgrade, 81+ Player Pick, etc.)
- **Smart filtering** by storage, quality, rarity, league
- **OVR range support** for challenges with min/max requirements
- **Custom toggles** for Untradeable-only, Exclude Active Squad, ignore Position, etc.
- **Split-button challenge launch** with per-challenge preset menu
- **Automatic Build** after selecting a preset

## Dependencies

- [inject-some](https://github.com/BartJolling/inject-some) — Main-world script injection library for bypassing content-script isolation

## License

MIT

## Support

Found a bug or want to suggest a preset? [Open an issue](https://github.com/BartJolling/eafc-sbc-presets/issues) on GitHub.
