# 🏗️ СтройкаСтор — интернет-магазин строительных материалов

🚀 Современная переработка статического HTML-магазина на **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Swiper.js**.

## 🧰 Стек

| Технология | Назначение |
|---|---|
| ⚛️ Next.js 15 (App Router) | SSR/SSG, роутинг, метаданные, SEO |
| 🔷 TypeScript | Типобезопасность |
| 🎨 Tailwind CSS v4 | Стили и дизайн-токены (`@theme`) |
| 🎠 Swiper.js | Слайдеры: hero, товары, отзывы, галерея товара |
| 🛒 Zustand | Состояние корзины с сохранением в localStorage |
| 📝 React Hook Form + Zod | Валидация форм |
| ✨ Lucide React | Иконки |
| 🧩 clsx + tailwind-merge | Условные классы |

## 💻 Локальный запуск

```bash
npm install
npm run dev
```

🌐 Откройте [http://localhost:3000](http://localhost:3000).

## 📜 Скрипты

- 🛠️ `npm run dev` — режим разработки
- 🏗️ `npm run build` — production-сборка
- 🚀 `npm run start` — запуск production-сборки
- ✅ `npm run typecheck` — проверка типов

## 📁 Структура

```
src/
├── app/                  # страницы (App Router)
│   ├── page.tsx          # главная
│   ├── catalog/          # каталог
│   ├── category/[slug]/  # категории с фильтрами
│   ├── product/[slug]/   # карточка товара
│   ├── brands/ cart/ orders/ account/
│   ├── delivery/ payment/ return/
│   ├── documentation/ contacts/
│   ├── application-accepted/
│   └── not-found.tsx     # 404
├── components/           # UI-компоненты и слайдеры
├── lib/                  # данные, типы, утилиты
└── store/                # zustand-стор корзины
public/
├── images/               # изображения магазина
└── fonts/                # шрифты Manrope
```

## 🚀 Деплой

### 🐙 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

### ▲ Vercel

1. 📥 Зайдите в [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → выберите GitHub и репозиторий.
2. ⚙️ Framework Preset определится как **Next.js**. Настройки сборки заданы в `vercel.json`:
   - Build command: `npm run build`
   - Output Directory: `.next`
   - Node.js: `22` (дублируется в `.nvmrc` и `engines` в `package.json`)
3. 🔐 В **Environment Variables** добавьте при необходимости:
   - `NEXT_PUBLIC_SITE_URL` — публичный URL (например, `https://stroykastore.ru`). Если не задавать, во время сборки используются системные переменные Vercel `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` — ключ для карты на странице контактов.
4. 🎉 Нажмите **Deploy**.

После первого деплоя можно привязать кастомный домен в **Settings → Domains** и заново задеплоить (`Deployments → Redeploy`), чтобы `sitemap.xml`, `robots.txt` и метаданные подхватили новый адрес.

⚡ Благодаря статической генерации (`generateStaticParams`) страницы категорий и товаров отдаются как статичные и кэшируются на Edge Network Vercel.

💡 Переменные с префиксом `NEXT_PUBLIC_` вшиваются в сборку, поэтому после их изменения нужен **Redeploy** (при желании с очисткой кэша).

## 📌 Заметки

- 📦 Данные магазина (товары, категории, бренды, отзывы, заказы) находятся в `src/lib/data.ts` — их легко заменить на реальный API.
- 🖼️ Ассеты перенесены из оригинального проекта в `public/`.
- 🗄️ Папка `legacy/` — архив исходной статической вёрстки. Она остаётся в репозитории, но исключена из сборки (`outputFileTracingExcludes`), проверки типов (`tsconfig.json`) и деплоя (`.vercelignore`).
- 🌐 Адрес сайта для SEO читается из `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` → `http://localhost:3000` (`src/lib/site-url.ts`).
