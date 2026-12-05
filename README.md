# Web Studio — портфолио сайт

Қазақстандағы шағын және орта бизнеске сайт жасау қызметін ұсынатын веб-студияның бір беттік сайты.
Таза HTML, CSS және JavaScript. Тәуелділіктер мен құрастыру құралдары қажет емес.

## Құрылым

```
├── index.html          # Басты бет (барлық бөлімдер + SEO мета-тегтер)
├── 404.html            # «Бет табылмады» беті
├── css/style.css       # Барлық стильдер
├── js/main.js          # Мобильді мәзір, анимациялар, жыл
├── assets/favicon.svg  # Сайт иконкасы
├── assets/photo.webp   # Hero-дағы фоны алынған фото (2:3), photo-sm.webp — телефонға, photo.png — ескі браузерлерге
├── assets/work-*.webp  # Жұмыс үлгілерінің скриншоттары (.jpg — ескі браузерлерге)
├── robots.txt          # Іздеу роботтарына нұсқау
└── sitemap.xml         # Сайт картасы
```

## Компьютерде іске қосу

**1-тәсіл (ең оңай):** `index.html` файлын браузерде екі рет басып ашыңыз.

**2-тәсіл (жергілікті сервер, ұсынылады):**

```bash
# Python бар болса
python3 -m http.server 8000

# немесе Node.js бар болса
npx serve .
```

Содан кейін браузерде ашыңыз: <http://localhost:8000>

Телефоннан тексеру үшін: компьютер мен телефон бір Wi-Fi желісінде болсын, телефонда
`http://<компьютердің-IP-мекенжайы>:8000` ашыңыз.

## Жарияламас бұрын міндетті түрде өзгертіңіз

| Не | Қайда | Қазіргі мән |
|----|-------|-------------|
| WhatsApp нөмірі | `index.html` (барлық `wa.me/...` сілтемелері) | `77473614783` |
| Телефон нөмірі | `index.html` (`tel:` сілтемесі және JSON-LD) | `+7 747 361 47 83` |
| Домен | `index.html` (canonical, og:url, JSON-LD), `robots.txt`, `sitemap.xml` | `https://12nursultan22-commits.github.io/web-studio-portfolio/` |
| Студия атауы | `index.html`, `404.html` | `Web Studio` |
| Hero фотосы | `assets/photo.webp`, `photo-sm.webp`, `photo.png` — фоны мөлдір, 2:3 пропорция | қазіргі фото |
| Жұмыс үлгілері | `index.html` (`#works`) | Royal Select, Abir Perfumes |

Нөмірді бірден ауыстыру үшін редактордағы «Find & Replace» (Ctrl+Shift+H) арқылы
`77473614783` мәнін жаңа нөмірге (тек сандар, `+` белгісінсіз) ауыстырыңыз.

## Сайттың мекенжайы

Сайт GitHub Pages арқылы `gh-pages` бұтағынан жарияланады:
<https://12nursultan22-commits.github.io/web-studio-portfolio/>

Жаңарту үшін өзгерістерді `gh-pages` бұтағына push етіңіз:

```bash
git push origin HEAD:gh-pages
```

GitHub-та: репозиторий → **Settings** → **Pages** → Source: **Deploy from a branch**, Branch: `gh-pages`, папка `/ (root)`.

## Балама: Cloudflare Pages (тегін)

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. GitHub-ты қосып, `web-studio-portfolio` репозиторийін таңдаңыз
   (тізімде болмаса: **Configure GitHub App** → репозиторийге рұқсат беріңіз).
3. Баптаулар:
   - **Project name:** `web-studio-portfolio`
   - **Production branch:** `claude/lucid-curie-ol5dfn` (немесе кейін `main`-ге біріктірсеңіз — `main`)
   - **Framework preset:** `None`
   - **Build command:** бос қалдырыңыз
   - **Build output directory:** `/`
4. **Save and Deploy** — 1 минуттан кейін сайт `https://web-studio-portfolio.pages.dev` мекенжайында ашылады.

Әр push-тан кейін сайт өздігінен жаңарады. Cloudflare басқа мекенжай берсе (атау бос болмаса),
`index.html` (canonical, og:url, JSON-LD), `robots.txt` және `sitemap.xml` ішіндегі мекенжайды ауыстырыңыз.

Өз доменіңізді қосу: жоба → **Custom domains** → **Set up a custom domain**.

Жариялағаннан кейін сайтты [Google Search Console](https://search.google.com/search-console)
жүйесіне қосып, `sitemap.xml` файлын жіберіңіз.

## Мүмкіндіктер

- Редакциялық стиль: кремдік фон, қара мәтін, терракота акцент. Түстер `css/style.css` басындағы `:root` ішінде өзгертіледі
- Қаріптер: Oswald (үлкен «ПОРТФОЛИО»), Cormorant Garamond (тақырыптар), Inter (мәтін) — бәрі қазақ әріптерін қолдайды
- Айналып тұратын дөңгелек белгі, қалқып тұратын сайт макеттері
- Телефон, планшет және компьютерге бейімделген
- Мобильді мәзір (Esc пернесімен және сілтемені басқанда жабылады)
- Айналдырғанда элементтердің жұмсақ пайда болуы; «азайтылған қозғалыс» баптауы құрметтеледі
- Барлық тариф батырмалары WhatsApp-ты дайын хабарламамен ашады
- SEO: мета-тегтер, Open Graph, JSON-LD (schema.org), `robots.txt`, `sitemap.xml`, семантикалық HTML
- JavaScript өшірулі болса да мазмұн толық көрінеді
