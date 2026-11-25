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

1. 📥 Импортируйте репозиторий на [vercel.com/new](https://vercel.com/new).
2. ⚙️ Framework Preset определится автоматически (Next.js).
3. 🔨 Команды сборки: `npm run build`, Output Directory: `.next`.
4. 🔐 Добавьте переменные окружения при необходимости (см. `.env.example`).
5. 🎉 Нажмите **Deploy**.

⚡ Благодаря статической генерации (`generateStaticParams`) страницы категорий и товаров отдаются как статичные.

## 📌 Заметки

- 📦 Данные магазина (товары, категории, бренды, отзывы, заказы) находятся в `src/lib/data.ts` — их легко заменить на реальный API.
- 🖼️ Ассеты перенесены из оригинального проекта в `public/`.
- 🗄️ Папка `legacy/` — архив исходной статической вёрстки. Она остаётся в репозитории, но исключена из сборки (`outputFileTracingExcludes`), проверки типов (`tsconfig.json`) и деплоя (`.vercelignore`).
