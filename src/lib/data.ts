import type { Brand, Category, Order, Product, Review } from "./types";

export const categories: Category[] = [
  { slug: "building-materials", name: "Строительные материалы", image: "/images/catalog-page/building-materials.webp", count: 324 },
  { slug: "ceramic-tile", name: "Керамическая плитка", image: "/images/catalog-page/ceramic-tile.webp", count: 128 },
  { slug: "paints-varnishes", name: "Краски и лаки", image: "/images/catalog-page/paints-varnishes.webp", count: 216 },
  { slug: "plumbing", name: "Сантехника", image: "/images/catalog-page/plumbing.webp", count: 189 },
  { slug: "floor-coverings", name: "Напольные покрытия", image: "/images/catalog-page/floor-coverings.webp", count: 142 },
  { slug: "tools", name: "Инструменты", image: "/images/catalog-page/tools.webp", count: 405 },
  { slug: "wall-decoration", name: "Обои и отделка", image: "/images/catalog-page/ceiling-wall-decoration.webp", count: 97 },
  { slug: "doors-windows", name: "Двери и окна", image: "/images/catalog-page/doors-and-windows.webp", count: 68 },
  { slug: "electrical", name: "Электротовары", image: "/images/catalog-page/electrical-goods.webp", count: 253 },
  { slug: "fasteners", name: "Крепёж и аксессуары", image: "/images/catalog-page/fasteners-and-accessories.webp", count: 512 },
  { slug: "climate", name: "Климат и отопление", image: "/images/catalog-page/climate-and-heating.webp", count: 114 },
  { slug: "lighting", name: "Освещение", image: "/images/catalog-page/lighting.webp", count: 176 },
];

export const brands: Brand[] = [
  { slug: "knauf", name: "Knauf", logo: "/images/temp/index/brand-1.webp", country: "Германия", count: 42 },
  { slug: "tikkurila", name: "Tikkurila", logo: "/images/temp/index/brand-2.webp", country: "Финляндия", count: 38 },
  { slug: "bosch", name: "Bosch", logo: "/images/temp/index/brand-3.webp", country: "Германия", count: 76 },
  { slug: "ceresit", name: "Ceresit", logo: "/images/temp/index/brand-4.webp", country: "Германия", count: 55 },
  { slug: "makita", name: "Makita", logo: "/images/temp/index/brand-5.webp", country: "Япония", count: 63 },
  { slug: "tefal", name: "Tefal", logo: "/images/temp/index/brand-6.webp", country: "Франция", count: 21 },
  { slug: "sika", name: "Sika", logo: "/images/temp/index/brand-7.webp", country: "Швейцария", count: 34 },
  { slug: "volt", name: "Volt", logo: "/images/temp/index/brand-8.webp", country: "Россия", count: 48 },
  { slug: "aqua", name: "Aqua", logo: "/images/temp/index/brand-9.webp", country: "Россия", count: 29 },
  { slug: "horizont", name: "Horizont", logo: "/images/temp/index/brand-10.webp", country: "Россия", count: 31 },
  { slug: "l-g", name: "LG", logo: "/images/temp/index/brand-11.webp", country: "Ю. Корея", count: 27 },
  { slug: "zubs", name: "Zubs", logo: "/images/temp/index/brand-12.webp", country: "Россия", count: 18 },
];

const productNames: { name: string; category: string; brand: string; price: number; unit: string }[] = [
  { name: "Шпатлёвка масляно-клеевая 3 кг", category: "building-materials", brand: "Ceresit", price: 289, unit: "уп." },
  { name: "Грунтовка глубокого проникновения 10 л", category: "building-materials", brand: "Ceresit", price: 549, unit: "канистра" },
  { name: "Сухая смесь цементная М150 25 кг", category: "building-materials", brand: "Knauf", price: 412, unit: "мешок" },
  { name: "Клей для керамической плитки 25 кг", category: "building-materials", brand: "Knauf", price: 598, unit: "мешок" },
  { name: "Плитка керамическая напольная 30×30 см", category: "ceramic-tile", brand: "Aqua", price: 1190, unit: "м²" },
  { name: "Плитка керамогранит полированный 60×60", category: "ceramic-tile", brand: "Aqua", price: 2190, unit: "м²" },
  { name: "Краска акриловая для стен и потолка 5 л", category: "paints-varnishes", brand: "Tikkurila", price: 3480, unit: "ведро" },
  { name: "Краска латексная моющаяся 2,5 л", category: "paints-varnishes", brand: "Tikkurila", price: 1980, unit: "ведро" },
  { name: "Лак для дерева матовый 1 л", category: "paints-varnishes", brand: "Zubs", price: 870, unit: "банка" },
  { name: "Смеситель для раковины хром", category: "plumbing", brand: "Aqua", price: 4290, unit: "шт." },
  { name: "Унитаз напольный с крышкой", category: "plumbing", brand: "Aqua", price: 8990, unit: "шт." },
  { name: "Радиатор алюминиевый 8 секций", category: "climate", brand: "Horizont", price: 6250, unit: "шт." },
  { name: "Ламинат 12 мм дуб натуральный", category: "floor-coverings", brand: "Knauf", price: 1490, unit: "м²" },
  { name: "Линолеум бытовой 3 м", category: "floor-coverings", brand: "Horizont", price: 690, unit: "м²" },
  { name: "Дрель-шуруповёрт аккумуляторная 18В", category: "tools", brand: "Bosch", price: 12490, unit: "шт." },
  { name: "Перфоратор SDS-plus 800 Вт", category: "tools", brand: "Makita", price: 9870, unit: "шт." },
  { name: "Набор отвёрток 12 шт.", category: "tools", brand: "Bosch", price: 1290, unit: "набор" },
  { name: "Уровень лазерный самонивелирующийся", category: "tools", brand: "Bosch", price: 7490, unit: "шт." },
  { name: "Обои виниловые под покраску", category: "wall-decoration", brand: "Tikkurila", price: 890, unit: "рулон" },
  { name: "Обои флизелиновые klassik", category: "wall-decoration", brand: "Zubs", price: 1290, unit: "рулон" },
  { name: "Дверь межкомнатная глухая 900 мм", category: "doors-windows", brand: "Zubs", price: 18990, unit: "шт." },
  { name: "Окно ПВХ двухкамерное 1,5×1,4 м", category: "doors-windows", brand: "Horizont", price: 24500, unit: "шт." },
  { name: "Розетка с заземлением 16А белая", category: "electrical", brand: "Volt", price: 190, unit: "шт." },
  { name: "Выключатель одноклавишный", category: "electrical", brand: "Volt", price: 210, unit: "шт." },
  { name: "Кабель медный ВВГ 3×2,5 (барабан)", category: "electrical", brand: "Volt", price: 6890, unit: "барабан" },
  { name: "Саморез по дереву 4×50 (100 шт.)", category: "fasteners", brand: "Zubs", price: 320, unit: "уп." },
  { name: "Дюбель универсальный 6×40 (100 шт.)", category: "fasteners", brand: "Zubs", price: 280, unit: "уп." },
  { name: "Профиль алюминиевый для плитки 2,5 м", category: "fasteners", brand: "Sika", price: 420, unit: "шт." },
  { name: "Герметик силиконовый 280 мл", category: "fasteners", brand: "Sika", price: 450, unit: "туба" },
  { name: "Котёл газовый настенный 24 кВт", category: "climate", brand: "Horizont", price: 48900, unit: "шт." },
  { name: "Тепловой насос воздух-вода 8 кВт", category: "climate", brand: "LG", price: 128900, unit: "шт." },
  { name: "Светодиодная лампа E27 9 Вт", category: "lighting", brand: "LG", price: 290, unit: "шт." },
  { name: "Светильник потолочный встраиваемый", category: "lighting", brand: "Volt", price: 990, unit: "шт." },
  { name: "Люстра подвесная современная", category: "lighting", brand: "LG", price: 7490, unit: "шт." },
  { name: "Вентилятор вытяжной 100 мм", category: "climate", brand: "Horizont", price: 1350, unit: "шт." },
];

const descriptions = [
  "Высококачественный материал для профессионального и бытового применения. Отлично подходит для ремонтных и отделочных работ, обеспечивает долговечное и надёжное покрытие.",
  "Современный материал с улучшенными характеристиками. Прост в использовании, безопасен для здоровья и подходит для работ внутри и снаружи помещений.",
  "Проверенный временем продукт от ведущего производителя. Гарантирует отличный результат и соответствует всем современным стандартам качества.",
];

export const products: Product[] = productNames.map((item, index) => {
  const category = categories.find((c) => c.slug === item.category)!;
  const imageNum = (index % 18) + 1;
  const badge: Product["badge"] = index % 7 === 0 ? "hit" : index % 5 === 0 ? "sale" : index % 9 === 0 ? "new" : undefined;
  return {
    id: index + 1,
    slug: `product-${index + 1}`,
    name: item.name,
    category: item.category,
    categoryName: category.name,
    brand: item.brand,
    price: item.price,
    oldPrice: badge === "sale" ? Math.round(item.price * 1.25) : undefined,
    rating: 4 + (index % 2) * 0.5,
    reviews: 3 + ((index * 7) % 48),
    image: `/images/temp/category-page/product-${imageNum}.webp`,
    badge,
    unit: item.unit,
    inStock: index % 11 !== 0,
    description: descriptions[index % descriptions.length],
    specs: [
      { label: "Бренд", value: item.brand },
      { label: "Категория", value: category.name },
      { label: "Страна производства", value: brands.find((b) => b.name === item.brand)?.country ?? "Россия" },
      { label: "Единица измерения", value: item.unit },
      { label: "Гарантия", value: "12 месяцев" },
    ],
  };
});

export const heroSlides = [
  {
    image: "/images/index/main-slider-bg-1.webp",
    title: "Специальные предложения",
    description: "на строительные материалы и товары для ремонта",
    badge: "Скидки до 40%",
  },
  {
    image: "/images/index/main-slider-bg-2.webp",
    title: "Распродажа инструментов",
    description:
      "«СтройкаСтор» стремится сделать условия покупки максимально выгодными для каждого покупателя, поэтому на сайте регулярно появляются товары со скидкой",
    badge: "Более 5000 товаров",
  },
];

export const reviews: Review[] = [
  { id: 1, name: "Александр П.", date: "12.09.2026", rating: 5, text: "Отличный магазин! Заказал материалы для ремонта квартиры — всё привезли вовремя, качество на высоте. Консультант помог подобрать нужные позиции.", avatar: "/images/temp/index/avatar-1.webp" },
  { id: 2, name: "Мария К.", date: "05.09.2026", rating: 5, text: "Пользуюсь этим магазином уже второй год. Всегда свежие акции, быстрая доставка и приятные цены. Рекомендую!", avatar: "/images/temp/index/avatar-2.webp" },
  { id: 3, name: "Дмитрий С.", date: "28.08.2026", rating: 4, text: "Хороший ассортимент и адекватные цены. Один товар был отсутствовать на складе, но быстро предложили замену.", avatar: "/images/temp/index/avatar-3.webp" },
  { id: 4, name: "Ольга В.", date: "14.08.2026", rating: 5, text: "Заказывала плитку и клей — привезли аккуратно, ничего не билось. Отдельное спасибо за профессиональную консультацию.", avatar: "/images/temp/index/avatar-4.webp" },
  { id: 5, name: "Игорь М.", date: "02.08.2026", rating: 5, text: "Строю дом, всё покупаю здесь. Удобно, что можно заказать доставку прямо на объект. Цены конкурентные.", avatar: "/images/temp/index/avatar-1.webp" },
  { id: 6, name: "Елена Н.", date: "21.07.2026", rating: 4, text: "Быстро оформила заказ и получила его на следующий день. Удобный сайт и понятный интерфейс.", avatar: "/images/temp/index/avatar-2.webp" },
];

export const orders: Order[] = [
  {
    id: "ST-284719",
    date: "18.09.2026",
    status: "delivered",
    total: 15980,
    items: [
      { name: "Краска акриловая для стен 5 л", image: "/images/temp/category-page/product-7.webp", quantity: 2, price: 3480 },
      { name: "Грунтовка глубокого проникновения 10 л", image: "/images/temp/category-page/product-2.webp", quantity: 1, price: 549 },
      { name: "Шпатлёвка масляно-клеевая 3 кг", image: "/images/temp/category-page/product-1.webp", quantity: 3, price: 289 },
    ],
  },
  {
    id: "ST-279103",
    date: "02.09.2026",
    status: "processing",
    total: 12490,
    items: [
      { name: "Дрель-шуруповёрт аккумуляторная 18В", image: "/images/temp/category-page/product-15.webp", quantity: 1, price: 12490 },
    ],
  },
  {
    id: "ST-265840",
    date: "14.08.2026",
    status: "delivered",
    total: 4280,
    items: [
      { name: "Плитка керамическая напольная 30×30 см", image: "/images/temp/category-page/product-5.webp", quantity: 2, price: 1190 },
      { name: "Клей для керамической плитки 25 кг", image: "/images/temp/category-page/product-4.webp", quantity: 2, price: 598 },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
