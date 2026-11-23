"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";
import LegacyPicture from "./LegacyPicture";

const PRODUCT_CODE = "34078988-0047";

const infoItems = [
  { icon: "info24", text: "Можно сделать заказ только от одного поставщика" },
  {
    icon: "delivery24",
    text: "Доставка осуществляется курьерами поставщика или службой курьеров Достависта. Также товар можно забрать самостоятельно от поставщика",
  },
  {
    icon: "order24",
    text: "Точная сумма доставки будет определена после после подтверждения заказа",
  },
];

export default function CartView() {
  const items = useCart((state) => state.items);
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const [mounted, setMounted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  // Дожидаемся гидратации сохранённой корзины из localStorage.
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const formattedTotal = new Intl.NumberFormat("ru-RU").format(total);

  return (
    <section className="column-section st-block">
      <div className="container">
        <div className="column-section__inner">
          <h2 className="hidden">Товары в корзине</h2>
          <ul className="column-section__body cart-section">
            {items.length === 0 ? (
              <li className="cart-section__item">
                <div className="ordering-form">
                  <p>В корзине пока нет товаров.</p>
                  <Link href="/catalog" className="main-btn main-btn--yellow">
                    Перейти в каталог
                  </Link>
                </div>
              </li>
            ) : (
              items.map((item, index) => (
                <li className="cart-section__item cart-item" key={item.product.id}>
                  <div className="cart-item__img-block">
                    <LegacyPicture
                      src={item.product.image}
                      alt={item.product.name}
                      imgClassName="order-item__img"
                    />
                  </div>
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="cart-item__product-name"
                  >
                    {item.product.name}
                  </Link>
                  <span className="cart-item__product-price currency">
                    {new Intl.NumberFormat("ru-RU").format(item.product.price)}
                  </span>
                  <div className="cart-item__product-quantity num-input">
                    <input
                      type="number"
                      name={`name-${index + 1}`}
                      className="num-input-area"
                      form="ordering-form"
                      min="1"
                      max="99"
                      value={item.quantity}
                      onChange={(event) =>
                        setQuantity(
                          item.product.id,
                          Math.max(1, Math.min(99, Number(event.target.value) || 1))
                        )
                      }
                      aria-label="Количество"
                    />
                    <button
                      type="button"
                      className="num-input-btn-up main-btn"
                      onClick={() => setQuantity(item.product.id, Math.min(99, item.quantity + 1))}
                      aria-label="Увеличить количество"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="num-input-btn-down main-btn"
                      onClick={() => setQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      aria-label="Уменьшить количество"
                    >
                      -
                    </button>
                  </div>
                  <div className="cart-item__order">
                    Код товара:
                    <span>{PRODUCT_CODE}</span>
                  </div>
                  <button
                    type="button"
                    className="cart-item__btn main-btn"
                    onClick={() => removeItem(item.product.id)}
                  >
                    Удалить товар
                  </button>
                </li>
              ))
            )}
          </ul>
          <div className="column-section__asside">
            <form
              action="#"
              id="ordering-form"
              className="column-section__form ordering-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset>
                <legend className="ordering-section__legend">Итого</legend>
                <dl className="ordering-form__info">
                  <div className="ordering-form__info-row">
                    <dt>Количество товара</dt>
                    <dd>{count} шт.</dd>
                  </div>
                  <div className="ordering-form__info-row">
                    <dt>Товаров на сумму</dt>
                    <dd className="currency">{formattedTotal}</dd>
                  </div>
                  <div className="ordering-form__info-row">
                    <dt>Поставщик</dt>
                    <dd>Аксон</dd>
                  </div>
                </dl>
              </fieldset>
              <fieldset>
                <legend className="ordering-section__legend">Способ оплаты</legend>
                <label className="ordering-form__radio radio">
                  <span className="radio__name">Картой</span>
                  <input
                    className="radio__input"
                    type="radio"
                    value="card"
                    name="payment-method"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <span className="radio__box"></span>
                </label>
                <label className="ordering-form__radio radio">
                  <span className="radio__name">Наличными</span>
                  <input
                    className="radio__input"
                    type="radio"
                    value="cash"
                    name="payment-method"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                  />
                  <span className="radio__box"></span>
                </label>
              </fieldset>
              <button type="submit" className="ordering-form__submit main-btn main-btn--yellow">
                Оформить заказ
              </button>
            </form>
            <ul className="column-section__list-info">
              {infoItems.map((item) => (
                <li className="column-section__list-info-item" key={item.icon}>
                  <svg>
                    <use href={`/images/icons/icons.svg#${item.icon}`} />
                  </svg>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
