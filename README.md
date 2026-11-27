# 🏗️ СтройкаСтор — интернет-магазин строительных материалов

🚀 Современный интернет-магазин на **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Swiper.js**.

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



## 📌 Заметки

- 📦 Данные магазина (товары, категории, бренды, отзывы, заказы) находятся в `src/lib/data.ts` — их легко заменить на реальный API.
- 🌐 Адрес сайта для SEO читается из `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` → `http://localhost:3000` (`src/lib/site-url.ts`).
