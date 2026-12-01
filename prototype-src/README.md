# Исходники прототипа Akademia Muminków

- `src/0*.css` — CSS по разделам: `01-tokens.css` (все токены, `:root` + медиазапросы), `02-base`, `04-home`, `05-overlays`, `06-pages`
- `src/1*.html` — разметка: head, header, главная, внутренние страницы, footer
- `src/20-app.js` — JS (роутер по `#hash` только для прототипа, в WordPress не нужен)
- `img/` — логотип и картинки (PNG); `*.b64` — те же картинки для сборки
- Сборка `index.html`: `python3 build.py` (нужен Pillow)

План переноса на WordPress — в документе «Akademia Muminków — перенос на WordPress».
