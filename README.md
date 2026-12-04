# ⚽ Football Tactics Board

A minimal, bilingual (English / فارسی) football tactics board with national teams, modern kits, and formations updated to **December 3, 2026**.

## Features

- **Bilingual UI** — instant toggle between English and Persian (with full RTL support)
- **Modern kits** — Home / Away / Third kits for every team, with patterns (stripes, sash, halves, checker, gradient)
- **Proper field dimensions** — uses FIFA standard ratio `105 m × 68 m` for both vertical and horizontal orientations (no distortion)
- **Updated rosters** — projected 2026 World Cup squads for 12 top national teams
- **7 modern formations** — 4-3-3, 4-2-3-1, 4-4-2, 3-5-2, 3-4-3, 5-3-2, 4-1-2-1-2 (diamond)
- **Dark / light theme** toggle
- **No backend, no tracking** — everything runs in the browser; settings persist via localStorage

## Teams included

| Code | Team | Federation |
|------|------|------------|
| ARG | Argentina 🇦🇷 | CONMEBOL |
| BRA | Brazil 🇧🇷 | CONMEBOL |
| FRA | France 🇫🇷 | UEFA |
| ENG | England 🏴 | UEFA |
| ESP | Spain 🇪🇸 | UEFA |
| GER | Germany 🇩🇪 | UEFA |
| POR | Portugal 🇵🇹 | UEFA |
| ITA | Italy 🇮🇹 | UEFA |
| NED | Netherlands 🇳🇱 | UEFA |
| CRO | Croatia 🇭🇷 | UEFA |
| BEL | Belgium 🇧🇪 | UEFA |
| IRN | Iran 🇮🇷 | AFC |

## File structure

```
football-tactics-board/
├── index.html       # markup + i18n hooks
├── styles.css       # minimal dark/light theme + FIFA-ratio pitch
├── data.js          # teams, players (bilingual), kits, formations
├── app.js           # rendering, kit SVG generator, language/theme toggle
├── icon.svg         # custom tactics-board favicon
└── README.md
```

## Run locally

Just open `index.html` in any modern browser. No build step, no dependencies.

Or serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Push these files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select branch `main` and folder `/root`.
4. Save. The app will be live at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- Rosters reflect best-known projected squads for the 2026 World Cup cycle. Some veteran players may have retired by the actual tournament; update `data.js` if needed.
- Kit colors and patterns are stylized approximations of the 2024-26 kits, not pixel-perfect replicas.
- All player names appear in both English and Persian.

## License

MIT — free to use, modify, and distribute.

---

Updated: December 3, 2026
