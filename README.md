# TripodTerra · Crystal of Twenty Arts (sample)

Interactive 3D piece: golden ding with burning fire inside a frosted icosahedron crystal.
Each of the 20 facets is one service; hovering enlarges its icon and shows name + description.

## Files
- `dist/tripod-crystal.html` — built, self-contained page (open directly or embed in an iframe)
- `main.js` — scene, fire shader, crystal, interaction, i18n
- `icons.js` — the 20 icons as path data (earth = ochre gold, fire = vermilion) + canvas drawing
- `icons/*.svg` — the same 20 icons as standalone SVG files
- `locales/en.json`, `zh-CN.json`, `zh-TW.json` — all visible text
- `index.tpl.html` — page shell and styles; `build.cjs` — bundler script

## Build
    npm install
    npm run build

## i18n
Text lives only in `locales/*.json`, keyed by service id
(`bazi, ziwei, horoscope, bone-weight, number, tarot, iching, dream, career, datepick, matchmaking,
naming, fengshui, company_name, office, face, palm, mbti, qimen, liuyao` — the ids used in the site's `/chat?service=` links where one exists).

Initial language: `?lang=zh-TW` in the URL, otherwise the browser language.

From the same page:

    TripodCrystal.setLocale('zh-TW');
    TripodCrystal.addLocale('ja', {ui: {tag: '…', hint: '…'}, services: {bazi: {name: '…', desc: '…'}}});
    addEventListener('tripodcrystal:select', (e) => location.href = '/chat?service=' + e.detail.id);

From a parent page when embedded in an iframe:

    frame.contentWindow.postMessage({type: 'tripodcrystal:setLocale', locale: 'zh-TW'}, '*');
    addEventListener('message', (e) => { if (e.data?.type === 'tripodcrystal:select') { /* e.data.id */ } });

Missing keys fall back to English. To feed your site's own i18n (next-intl, i18next…), call
`addLocale(locale, messages)` with the same shape, then `setLocale(locale)`.

`window.youartPreview` calls are optional hooks for the YouArt preview and are ignored elsewhere.
