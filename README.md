# Tactic Board ⚽

A football tactics board that runs in the browser and works **online and offline** (installable PWA).

- Clubs and national teams, each with three modes: **Starting XI**, **Possession & Attack**, **Defending**
- 20 formations, drag players anywhere, run arrows, captain
- **Match** view: two teams on one pitch, vertical or horizontal, with kit colours and auto GK colours
- Copy / paste whole teams, up to 30 players per team
- Export a lineup image, share a lineup as text
- **7 pitch themes**: Grass, Dark, Night, Neon, Ice, Retro, UCL gold
- **Day / night mode**: Auto (follows your device), Dark or Light
- **Kit editor**: set home & away kit colours and stripes for any team — including teams you add yourself
- **Tactic files**: save your whole workspace as named files, switch between them, export / import as JSON
- FIFA-proportioned markings: penalty spots, D-arcs, corner arcs, goals — true 105:68 ratio in horizontal mode
- No build step, no dependencies

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `tactic-board`).
2. Upload **all files in this folder** and commit them to the `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. After a minute the app is live at `https://<you>.github.io/tactic-board/`.

## Install it and use it offline

- **iPhone (Safari):** open the link → Share → *Add to Home Screen*.
- **Android (Chrome):** open the link → menu → *Install app*.
- Open it once while online. After that it works with no connection.

## Updating

After you change any app file, edit the first lines of `sw.js` and bump the version (`v7` → `v8`), then commit.
Online users get the new version on their next visit (the old one is shown once, then it refreshes in the background).

## Your data

Teams, lineups and settings are stored in the browser (`localStorage`) on each device.
Kits and files you create are stored on the device too. Use **📁 Files → ⬇ Export** to back up your whole workspace as a JSON file and **⬆ Import** to restore it.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App structure |
| `styles.css` | Styles, pitch themes, day/night mode |
| `app1.js`, `app2.js` | Core app (teams, formations, match view) |
| `app3.js` | Add-on: pitch themes, day/night mode, kit editor, tactic files, pitch geometry |
| `manifest.webmanifest` | Install metadata (name, icons, colours) |
| `sw.js` | Offline cache |
| `icons/icon.svg` | App icon |

## Icon

A minimal dark badge: a white football with a single black pentagon and three gold stars above it — a cleaner take on the UEFA Champions League "starball".

## Teams included

**Clubs:** Manchester United, Manchester City, Chelsea, Arsenal, Liverpool, Tottenham, Bayern Munich, Borussia Dortmund, AC Milan, Inter, Juventus, Napoli, Roma, Como, Real Madrid, Barcelona, Atlético Madrid, Paris Saint-Germain, Aston Villa, RB Leipzig.

**National teams:** England, Spain, Portugal, Brazil, Germany, Italy, Netherlands, France, Argentina.

**Special:** Manchester United 1999 (treble winners), Manchester United 2008 (European champions), Japan – Captain Tsubasa.

Rosters reflect squads as of late November 2026.
