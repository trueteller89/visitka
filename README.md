# РТ61

SPA на **Vite + React 19 + Tailwind CSS v4 + React Router (HashRouter) + framer-motion**.
Головна сторінка — односторінковий лендінг: hero → анонс наступної зустрічі зі зворотним
відліком → архів спогадів → команда → контакти. Кожна подія має власну сторінку з фотоальбомом.

## Як запустити

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # готовий сайт у dist/
npm run preview  # перевірити зібрану версію
npm run lint
```

## Де що лежить

```
src/
  data/events.js        # ВСІ дані: інформація про групу, події, учасники
  components/
    Layout.jsx          # хедер + футер + навігація по секціях
    Hero.jsx            # перший екран
    NextEvent.jsx       # анонс найближчої події + "далі в афіші"
    Countdown.jsx       # таймер до дати
    Memories.jsx        # архів спогадів з фільтром за роком
    Team.jsx            # куратор і актив групи
    Contacts.jsx        # контакти
  pages/
    Home.jsx            # збірка головної сторінки
    EventPage.jsx       # сторінка події + лайтбокс галереї
  App.jsx               # роутинг
public/memories/        # зображення (зараз — тимчасові SVG-заглушки)
scripts/gen-placeholders.mjs  # генератор цих заглушок
```

## Як додати подію

Відкрийте `src/data/events.js` і додайте об'єкт у масив `events`:

```js
{
  id: 'nazva-2027',                 // унікальний id → URL /#/event/nazva-2027
  title: 'Назва події',
  date: '2027-03-01T18:00:00',      // ISO-дата
  place: 'Де саме',
  status: 'upcoming',               // 'upcoming' або 'past'
  cover: '/memories/photo-1.webp',
  summary: 'Короткий опис для картки',
  description: 'Повний опис для сторінки події',
  details: ['Зустріч: ...', 'Місце: ...', 'Що взяти: ...'],
  photos: [{ src: '/memories/photo-1.webp', alt: 'Опис фото' }],
}
```

- Найближча **upcoming** подія автоматично стає блоком «Наступна зустріч» із таймером.
- Усі **past** події автоматично потрапляють в архів «Спогади» (фільтр за роком будується сам).
- Коли подія минула — змініть `status` на `'past'`, і вона переїде в архів.

## Фото

Покладіть зображення у `public/memories/` (краще `.webp`, ~1200 px по ширині, до 300 КБ)
і вкажіть шляхи на кшталт `/memories/photo-1.webp`. Тимчасові SVG-заглушки можна видалити —
вони генеруються командою `node scripts/gen-placeholders.mjs`.

## Деплой на безкоштовний хостинг

Оскільки використовується `HashRouter`, жодних налаштувань переписування URL не потрібно —
сайт працює як статичні файли з `dist/` на будь-якому хостингу.

### Cloudflare Pages або Netlify (рекомендовано)

1. Запуште проєкт у GitHub.
2. Cloudflare Pages → *Create project* → підключіть репозиторій.
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Netlify — те саме: *Add new site* → *Import an existing project*.
4. Готово: сайт на `*.pages.dev` / `*.netlify.app`, HTTPS і авто-деплой при кожному `git push`.

### GitHub Pages

1. У `vite.config.js` вкажіть `base: '/назва-репозиторію/'`.
2. `npm run build` і задеплойте `dist/` (наприклад, через пакет `gh-pages`:
   `npm i -D gh-pages`, скрипт `"deploy": "gh-pages -d dist"`).
3. У налаштуваннях репозиторію: *Settings → Pages → Deploy from branch → gh-pages*.

## Що варто замінити перед публікацією

- [ ] `src/data/events.js` — назва групи, університет, куратор, учасники, посилання на соцмережі (зараз заглушки).
- [ ] `index.html` — `<title>`, `og:title`, `og:description` (для гарного прев'ю в чатах).
- [ ] `public/memories/` — справжні фото замість SVG-заглушок.
- [ ] `public/favicon.svg` — іконка сайту.