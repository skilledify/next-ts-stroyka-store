"use client";

import Link from "next/link";
import { useState } from "react";
import LegacyPicture from "./LegacyPicture";
import { legacyPopularBrands } from "@/lib/legacy-data";

type BrandLink = { name: string; aria?: string };
type BrandGroup = { letter: string; label: string; items: BrandLink[] };

const filterLetters: { label: string; letter: string }[] = [
  { label: "Все", letter: "all" },
  { label: "A", letter: "a-latin" },
  { label: "B", letter: "b-latin" },
  { label: "C", letter: "c-latin" },
  { label: "D", letter: "d-latin" },
  { label: "E", letter: "e-latin" },
  { label: "F", letter: "f-latin" },
  { label: "G", letter: "g-latin" },
  { label: "H", letter: "h-latin" },
  { label: "I", letter: "i-latin" },
  { label: "J", letter: "j-latin" },
  { label: "K", letter: "k-latin" },
  { label: "L", letter: "l-latin" },
  { label: "M", letter: "m-latin" },
  { label: "N", letter: "n-latin" },
  { label: "O", letter: "o-latin" },
  { label: "P", letter: "p-latin" },
  { label: "Q", letter: "q-latin" },
  { label: "R", letter: "r-latin" },
  { label: "S", letter: "s-latin" },
  { label: "T", letter: "t-latin" },
  { label: "U", letter: "u-latin" },
  { label: "V", letter: "v-latin" },
  { label: "W", letter: "w-latin" },
  { label: "Z", letter: "z-latin" },
  { label: "А", letter: "а" },
  { label: "Б", letter: "б" },
  { label: "Г", letter: "г" },
  { label: "Д", letter: "д" },
  { label: "Е", letter: "е" },
  { label: "Ж", letter: "ж" },
  { label: "З", letter: "з" },
  { label: "И", letter: "и" },
  { label: "К", letter: "к" },
  { label: "Л", letter: "л" },
  { label: "М", letter: "м" },
  { label: "Н", letter: "н" },
  { label: "О", letter: "о" },
  { label: "П", letter: "п" },
  { label: "Р", letter: "р" },
  { label: "С", letter: "с" },
  { label: "Т", letter: "т" },
  { label: "У", letter: "у" },
  { label: "Ф", letter: "ф" },
  { label: "Ш", letter: "ш" },
  { label: "Э", letter: "э" },
  { label: "Я", letter: "я" },
];

const brandGroups: BrandGroup[] = [
  {
    letter: "a-latin", label: "A",
    items: [
      { name: "ASB-Woodline", aria: "АСБ Вудлайн" },
      { name: "AVS", aria: "АВС" },
      { name: "Alma Ceramica", aria: "Алма Керамика" },
      { name: "Alvaro-Banos", aria: "Алваро Банос" },
      { name: "Am.Pm", aria: "Аэм Пиэм" },
      { name: "Apecs", aria: "Апекс" },
      { name: "Appetite", aria: "Аппетитэ" },
      { name: "Attribute", aria: "Аттрибутэ" },
      { name: "Auto Standart", aria: "Ауто Стандарт" },
      { name: "Axima", aria: "Аксима" },
      { name: "Azario", aria: "Азарио" },
    ],
  },
  {
    letter: "b-latin", label: "B",
    items: [
      { name: "BBLB", aria: "Би Би Эль Би" },
      { name: "BOYSCOUT", aria: "Бойскаут" },
      { name: "BRAVAT", aria: "Брават" },
      { name: "Belani", aria: "Белани" },
      { name: "Belezza", aria: "Белезза" },
      { name: "Belinka", aria: "Белинка" },
      { name: "Blocker", aria: "Блокер" },
      { name: "Bosch", aria: "Бош" },
      { name: "Bostik", aria: "Бостик" },
      { name: "Braver", aria: "Бравер" },
      { name: "Bussare", aria: "Бушейр" },
    ],
  },
  {
    letter: "c-latin", label: "C",
    items: [
      { name: "Cemmix", aria: "Кеммикс" },
      { name: "Ceramica Konskie", aria: "Керрмамика Конски" },
      { name: "Ceramica Konskie", aria: "Керрмамика Конски" },
      { name: "Ceresit", aria: "Цэрэзит" },
      { name: "Ceresit", aria: "Цэрэзит" },
      { name: "Ceresit", aria: "Цэрэзит" },
    ],
  },
  {
    letter: "d-latin", label: "D",
    items: [
      { name: "DAP", aria: "ДАП" },
      { name: "DARIIS", aria: "Дарис" },
      { name: "Damixa", aria: "Дамикса" },
      { name: "Deco Room", aria: "Деко Рум" },
      { name: "Decoretto", aria: "Декоретто" },
      { name: "Docke", aria: "Доке" },
      { name: "Dora", aria: "Дора" },
      { name: "Dufa", aria: "Дуфа" },
      { name: "Dulux", aria: "Дулукс" },
      { name: "Duschy", aria: "Дучи" },
    ],
  },
  {
    letter: "e-latin", label: "E",
    items: [
      { name: "EKF", aria: "Е Кей Эф" },
      { name: "ESKO", aria: "Эско" },
      { name: "EUROTEX", aria: "Евротекс" },
      { name: "Egger", aria: "Эггер" },
      { name: "Element", aria: "Элемент" },
      { name: "Elfe", aria: "Элф" },
      { name: "Elysium", aria: "Элизиум" },
      { name: "Energizer", aria: "Энерджайзер" },
      { name: "Energy", aria: "Энерджи" },
      { name: "Erismann", aria: "Эрисманн" },
      { name: "Estima", aria: "Эстима" },
    ],
  },
  { letter: "f-latin", label: "F", items: [{ name: "Fischer", aria: "Фишер" }, { name: "Fora", aria: "Фора" }] },
  {
    letter: "g-latin", label: "G",
    items: [
      { name: "GP BATTERIES", aria: "Джи Пи Бэттериз" },
      { name: "GRANICOM", aria: "Граником" },
      { name: "GSHOSE", aria: "ДжейХос" },
      { name: "Gauss", aria: "Гаусс" },
      { name: "Gayafores", aria: "Гаяфорс" },
      { name: "Giaretti", aria: "Джиератти" },
      { name: "Gimi", aria: "Гими" },
      { name: "GlobalTile", aria: "ГлобалТайл" },
      { name: "Golden Tile", aria: "ГолденТайл" },
      { name: "Goldman", aria: "Голдмэн" },
      { name: "Gracia Ceramica", aria: "Грация Керамика" },
      { name: "Grinda", aria: "Гринда" },
      { name: "Grohe", aria: "Грох" },
      { name: "Gracia Ceramica", aria: "Грация Керамика" },
      { name: "Grinda", aria: "Гринда" },
      { name: "Grohe", aria: "Грох" },
    ],
  },
  {
    letter: "h-latin", label: "H",
    items: [
      { name: "HARO", aria: "Харо" },
      { name: "HEGEL", aria: "Хегель" },
      { name: "HELP", aria: "Хэлп" },
      { name: "HENKEL", aria: "Хэнкель" },
      { name: "Hammer", aria: "Хаммер" },
      { name: "Hobby", aria: "Хобби" },
      { name: "Home Color", aria: "Хоум Колор" },
      { name: "Husky", aria: "Хаски" },
      { name: "Huter", aria: "Хантер" },
    ],
  },
  {
    letter: "i-latin", label: "I",
    items: [
      { name: "IEK", aria: "Фй Е Кей" },
      { name: "IKA", aria: "Фй Кей Эй" },
      { name: "IVC", aria: "Ай Ви Си" },
      { name: "Ideal", aria: "Идеал" },
    ],
  },
  { letter: "j-latin", label: "J", items: [{ name: "Jika", aria: "Джайка" }] },
  {
    letter: "k-latin", label: "K",
    items: [
      { name: "KLEO", aria: "Клео" },
      { name: "Karcher", aria: "Кёрхер" },
      { name: "Kerama Marazzi", aria: "Керама Мараззи" },
      { name: "Kiilto", aria: "Кейэлто" },
      { name: "Kolner", aria: "Колнер" },
      { name: "Komar", aria: "Комар" },
      { name: "Kraftool", aria: "Крафтул" },
      { name: "Krass", aria: "Красс" },
      { name: "Kronostar", aria: "Кроностар" },
    ],
  },
  {
    letter: "l-latin", label: "L",
    items: [
      { name: "LUX", aria: "Люкс" },
      { name: "LaFavola", aria: "ЛеФавола" },
      { name: "Lasselsberger", aria: "Лессельсбергер" },
      { name: "Legrand", aria: "Легранд" },
      { name: "Lemark", aria: "Лемарк" },
      { name: "Lemax", aria: "Лемакс" },
      { name: "Leonord", aria: "Леонорд" },
    ],
  },
  {
    letter: "m-latin", label: "M",
    items: [
      { name: "METALTEX", aria: "Металтекс" },
      { name: "MONETA", aria: "Монета" },
      { name: "Makel", aria: "Мейкель" },
      { name: "Makita", aria: "Макита" },
      { name: "Mallony", aria: "Маллони" },
      { name: "Marburg", aria: "Марбург" },
      { name: "Marmiton", aria: "Мармитон" },
      { name: "Marshall", aria: "Маршал" },
      { name: "Matrix", aria: "Матрикс" },
      { name: "Meiwa Gravure Co., Ltd", aria: "Мейва Гравуре корпорейшн" },
      { name: "Milardo", aria: "Милардо" },
      { name: "Monopole", aria: "Монопол" },
      { name: "Murol", aria: "Мурол" },
    ],
  },
  {
    letter: "n-latin", label: "N",
    items: [{ name: "NRAVA HOME", aria: "Нрава Хоум" }, { name: "Norta", aria: "Норта" }],
  },
  { letter: "o-latin", label: "O", items: [{ name: "OLFA", aria: "Олфа" }] },
  {
    letter: "p-latin", label: "P",
    items: [
      { name: "PALLADIUM", aria: "Палладиум" },
      { name: "PROSEPT", aria: "Просепт" },
      { name: "Palisad", aria: "Палисад" },
      { name: "Park", aria: "Парк" },
      { name: "Pasabahce", aria: "Пасабэйс" },
      { name: "Phibo", aria: "Фибо" },
      { name: "Plast team", aria: "Пласт Тим" },
      { name: "Polynor", aria: "Полинор" },
      { name: "Power Cube", aria: "Пауэр Куб" },
    ],
  },
  { letter: "q-latin", label: "Q", items: [{ name: "Quick-Step", aria: "Куик Стэп" }] },
  {
    letter: "r-latin", label: "R",
    items: [
      { name: "Rasch", aria: "Рач" },
      { name: "Realistik", aria: "Реалистик" },
      { name: "Regent", aria: "Регент" },
      { name: "Rehau", aria: "Рехау" },
      { name: "Roca", aria: "Рока" },
      { name: "Rossinka", aria: "Росинка" },
    ],
  },
  {
    letter: "s-latin", label: "S",
    items: [
      { name: "Safeline", aria: "СэйфЛайн" },
      { name: "Salag", aria: "Салаг" },
      { name: "Santool", aria: "Сантул" },
      { name: "Schneider Electric", aria: "Шнэйдэр Электрик" },
      { name: "Sheffilton", aria: "Шэфилтон" },
      { name: "Soudal", aria: "Судал" },
      { name: "Stayer", aria: "Стайэр" },
      { name: "Swensa", aria: "Свэнса" },
    ],
  },
  {
    letter: "t-latin", label: "T",
    items: [
      { name: "T4P", aria: "Ти Фо Пи" },
      { name: "TRIUMPH NORD", aria: "Триумф Норд" },
      { name: "Tarkett", aria: "Таркет" },
      { name: "Thermo", aria: "Тэрмо" },
      { name: "Tokito", aria: "Токито" },
      { name: "Toplight", aria: "ТопЛайт" },
    ],
  },
  {
    letter: "u-latin", label: "U",
    items: [
      { name: "UNICUM", aria: "Юникум" },
      { name: "UNIVERSAL", aria: "Юнивёрсал" },
      { name: "Unibob", aria: "Юнибоб" },
      { name: "Unicorn", aria: "Юникорн" },
    ],
  },
  {
    letter: "v-latin", label: "V",
    items: [
      { name: "VIDIMA", aria: "Видима" },
      { name: "VODA", aria: "Вода" },
      { name: "Vents", aria: "Вэнтс" },
      { name: "Vernissage", aria: "Вернисаж" },
      { name: "Vincent", aria: "Винцэнт" },
      { name: "Vortex", aria: "Вортэкс" },
    ],
  },
  {
    letter: "w-latin", label: "W",
    items: [{ name: "WAGO", aria: "Ваго" }, { name: "Wester", aria: "Вестер" }],
  },
  { letter: "z-latin", label: "Z", items: [{ name: "Zalger", aria: "Залгер" }, { name: "Ziber", aria: "Зибер" }] },
  {
    letter: "а", label: "А",
    items: [
      { name: "АНИ" }, { name: "АСБ-Мебель" }, { name: "Авангард" }, { name: "Аист" },
      { name: "Аквафор" }, { name: "Альпа" }, { name: "Алюмет" }, { name: "Арей" },
      { name: "Артекс" }, { name: "Астрохим" },
    ],
  },
  {
    letter: "б", label: "Б",
    items: [
      { name: "Банные штучки" }, { name: "Барьер" }, { name: "Белвинил" },
      { name: "Брянские обои" }, { name: "Бытпласт" },
    ],
  },
  { letter: "г", label: "Г", items: [{ name: "Гипрофи" }] },
  {
    letter: "д", label: "Д",
    items: [
      { name: "Двери.ру" }, { name: "Дверной Континент" }, { name: "Делга" },
      { name: "Дельфа" }, { name: "Джоби" }, { name: "ДорВуд" }, { name: "Дэта" },
    ],
  },
  { letter: "е", label: "Е", items: [{ name: "Еврокерамика" }, { name: "Едим Дома" }] },
  { letter: "ж", label: "Ж", items: [{ name: "Жук" }] },
  {
    letter: "з", label: "З",
    items: [{ name: "Зеленая Аптека Садовода" }, { name: "Зенит" }, { name: "Зубр" }],
  },
  { letter: "и", label: "И", items: [{ name: "Индустрия" }, { name: "Итана" }] },
  {
    letter: "к", label: "К",
    items: [
      { name: "Кедр" }, { name: "Керамин" }, { name: "Колор Эксперт" }, { name: "Колорит" },
      { name: "Комарофф" }, { name: "Контакт" }, { name: "Континент" },
      { name: "Кукморский завод Металлопосуды" },
    ],
  },
  {
    letter: "л", label: "Л",
    items: [
      { name: "Лакра" }, { name: "Лесенка" }, { name: "Лесма" }, { name: "Лесозавод" },
      { name: "Лесстройпроект" }, { name: "Луга" }, { name: "Лукойл" },
    ],
  },
  { letter: "м", label: "М", items: [{ name: "Макрофлекс" }] },
  {
    letter: "н", label: "Н",
    items: [{ name: "Нева Тафт" }, { name: "Нрава" }, { name: "Нэфис" }],
  },
  {
    letter: "о", label: "О",
    items: [{ name: "ОКСО" }, { name: "Олимп" }, { name: "Ондулин" }, { name: "Орио" }],
  },
  {
    letter: "п", label: "П",
    items: [
      { name: "ПРОМЕТ" }, { name: "Пинотекс" }, { name: "Пластик Репаблик" },
      { name: "Пластмаркет" }, { name: "Полимербыт" }, { name: "Политэк" },
      { name: "Промрукав" }, { name: "Профильдорс" }, { name: "Профилюкс" },
    ],
  },
  { letter: "р", label: "Р", items: [{ name: "Ресанта" }, { name: "Рифар" }, { name: "Рыжий кот" }] },
  {
    letter: "с", label: "С",
    items: [
      { name: "СИБИН" }, { name: "СТН" }, { name: "Сантек" }, { name: "Саратовские обои" },
      { name: "Сельмаш" }, { name: "Сибртех" }, { name: "СоюзБалтКомплект" },
      { name: "Спарта" }, { name: "Ставр" }, { name: "Стальэмаль" },
      { name: "Старатели" }, { name: "Строитель" }, { name: "Ступино" },
    ],
  },
  {
    letter: "т", label: "Т",
    items: [
      { name: "ТДВ" }, { name: "ТОРН" }, { name: "Твоя Планета" },
      { name: "Технолайн" }, { name: "Тритон" },
    ],
  },
  { letter: "у", label: "У", items: [{ name: "Уют" }] },
  {
    letter: "ф", label: "Ф",
    items: [{ name: "Фаско" }, { name: "Фертика" }, { name: "Формат" }, { name: "Фрекен Бок" }],
  },
  { letter: "ш", label: "Ш", items: [{ name: "Шахтинская плитка" }, { name: "Штрих" }] },
  { letter: "э", label: "Э", items: [{ name: "ЭКО" }, { name: "Эко НОМ" }, { name: "Эксперт" }] },
  {
    letter: "я", label: "Я",
    items: [{ name: "Яр краски" }, { name: "Ярославский антисептик" }],
  },
];

export default function BrandsView() {
  const [active, setActive] = useState("all");

  return (
    <>
      <section className="popular-brands st-block">
        <div className="container">
          <div className="popular-brands__inner">
            <div className="popular-brands__title-block title-block">
              <h2 className="title-block__title main-title">Популярные бренды</h2>
              <Link
                href="#"
                className="title-block__more-btn main-btn main-btn--right-icon dynamic-transfer"
                data-dt="popular-brands__grid,after,600,max"
              >
                <span>Все бренды</span>
                <svg>
                  <use href="/images/icons/icons.svg#chevron-right24" />
                </svg>
              </Link>
            </div>
            <div className="popular-brands__grid">
              {legacyPopularBrands.map((brand, index) => (
                <Link href="#" className="popular-brands__item brand-item" key={`${brand.name}-${index}`}>
                  <LegacyPicture src={brand.image} alt={brand.name} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="brends st-block">
        <div className="container">
          <div className="brends__inner">
            <h2 className="brends__title hidden">Бренды</h2>
            <div className="brends__spoller brends-filter">
              <ul className="brends-filter__btns">
                {filterLetters.map((item) => (
                  <li className="brends-filter__item" key={item.letter}>
                    <button
                      type="button"
                      className={`main-btn brends-filter__btn${active === item.letter ? " _active" : ""}`}
                      data-letter={item.letter}
                      onClick={() => setActive(item.letter)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="brends-filter__blocks">
                {brandGroups.map((group) => (
                  <li
                    className={`brends-filter__blocks-item _add-line${
                      active === "all" || active === group.letter ? " _active" : ""
                    }`}
                    data-letter={group.letter}
                    key={group.letter}
                  >
                    <dl className="brends-filter__blocks-row">
                      <dt>{group.label}</dt>
                      <dd>
                        <ul className="brends-filter__grid">
                          {group.items.map((item, index) => (
                            <li key={`${item.name}-${index}`}>
                              <Link
                                href="#"
                                className="brends-filter__link mod-hover"
                                aria-label={item.aria}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
