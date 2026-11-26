/**
 * Канонический адрес сайта для метаданных, sitemap.xml и robots.txt.
 *
 * Приоритет:
 * 1. NEXT_PUBLIC_SITE_URL — задаётся в переменных окружения Vercel (или .env.local локально);
 * 2. VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL — системные переменные Vercel;
 * 3. http://localhost:3000 — локальная разработка без настроек.
 *
 * Важно: NEXT_PUBLIC_SITE_URL вшивается в сборку, поэтому после её изменения
 * нужно перезапустить деплой ( redeploy ), а не только обновить переменную.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
