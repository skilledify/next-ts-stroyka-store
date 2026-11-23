"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import LegacyPicture from "./LegacyPicture";

const contactSchema = z.object({
  name: z.string().min(2, "Введите имя"),
  email: z.string().email("Введите корректный e-mail"),
  phone: z.string().min(10, "Введите телефон"),
  message: z.string().min(10, "Сообщение должно быть не короче 10 символов"),
});
type ContactValues = z.infer<typeof contactSchema>;

const checkoutSchema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().min(10, "Введите телефон"),
  email: z.string().email("Введите корректный e-mail"),
  address: z.string().min(5, "Введите адрес доставки"),
  comment: z.string().optional(),
});
type CheckoutValues = z.infer<typeof checkoutSchema>;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = () => {
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="flex items-center gap-3 rounded border border-success bg-success/10 p-5 text-sm">
        <CheckCircle2 className="size-6 text-success" />
        <div>
          <p className="font-semibold">Сообщение отправлено!</p>
          <p className="text-ink-soft">Мы ответим вам в ближайшее время.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      <Field label="Ваше имя" error={errors.name?.message}>
        <input {...register("name")} className="input" placeholder="Иван" />
      </Field>
      <Field label="E-mail" error={errors.email?.message}>
        <input {...register("email")} className="input" placeholder="mail@example.com" />
      </Field>
      <Field label="Телефон" error={errors.phone?.message}>
        <input {...register("phone")} className="input" placeholder="+7 (___) ___-__-__" />
      </Field>
      <div />
      <Field label="Сообщение" error={errors.message?.message}>
        <textarea {...register("message")} rows={4} className="input resize-none" placeholder="Чем мы можем помочь?" />
      </Field>
      <div />
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary">Отправить сообщение</button>
      </div>
    </form>
  );
}

export function CheckoutForm({ total }: { total: number }) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({ resolver: zodResolver(checkoutSchema) });

  const onSubmit = () => setSent(true);

  if (sent) {
    return (
      <div className="rounded border border-line bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 size-12 text-success" />
        <h2 className="mb-2 text-2xl font-bold">Заявка принята!</h2>
        <p className="mb-6 text-ink-soft">Мы свяжемся с вами для подтверждения заказа.</p>
        <Link href="/application-accepted" className="btn-primary">Подробнее</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded border border-line bg-white p-5 md:p-7">
      <h2 className="mb-5 text-xl font-bold">Оформление заказа</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ваше имя" error={errors.name?.message}>
          <input {...register("name")} className="input" placeholder="Иван" />
        </Field>
        <Field label="Телефон" error={errors.phone?.message}>
          <input {...register("phone")} className="input" placeholder="+7 (999) 000-00-00" />
        </Field>
        <Field label="E-mail" error={errors.email?.message}>
          <input {...register("email")} className="input" placeholder="mail@example.com" />
        </Field>
        <Field label="Адрес доставки" error={errors.address?.message}>
          <input {...register("address")} className="input" placeholder="Улица, дом, квартира" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Комментарий">
            <textarea {...register("comment")} rows={3} className="input resize-none" placeholder="Дополнительная информация" />
          </Field>
        </div>
      </div>
      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-sm text-muted">Итого к оплате: </span>
          <span className="text-xl font-bold">{new Intl.NumberFormat("ru-RU").format(total)} ₽</span>
        </div>
        <button type="submit" className="btn-primary">Подтвердить заказ</button>
      </div>
    </form>
  );
}

/* ---------- Формы в стиле legacy (личный кабинет / доставка и оплата) ---------- */

const accountFields: {
  name: string;
  id: string;
  label: string;
  type: string;
  placeholder: string;
  full?: boolean;
}[] = [
  { name: "name", id: "name", label: "Имя", type: "text", placeholder: "Богдан" },
  { name: "surname", id: "surname", label: "Фамилия", type: "text", placeholder: "Порникин" },
  { name: "date", id: "date", label: "Дата рождения", type: "date", placeholder: "" },
  { name: "phone", id: "phone", label: "Телефон", type: "tel", placeholder: "+7 (359) 90-38-98" },
  { name: "mail", id: "mail", label: "E-mail", type: "email", placeholder: "youmail@mail.com", full: true },
  { name: "new-pass", id: "new-pass", label: "Новый пароль", type: "password", placeholder: "****************" },
  { name: "confirm-pass", id: "confirm-pass", label: "Подтверждение пароля", type: "password", placeholder: "****************" },
];

export function AccountForm() {
  const [values, setValues] = useState<Record<string, string>>({ date: "1989-05-24" });
  const [saved, setSaved] = useState(false);

  const update = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((state) => ({ ...state, [event.target.name]: event.target.value }));
  };

  return (
    <form
      action="#"
      name="personal-account"
      className="account-section__form account-form js-form-valid"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}
    >
      <fieldset>
        <legend className="main-title popup-title">Личная информация</legend>
        <div className="account-form__grid">
          {accountFields.map((field) => (
            <div
              className={`account-form__input-block input-block${field.full ? " account-form__input-block--full-width" : ""}`}
              key={field.id}
            >
              <label htmlFor={field.id} className="account-form__input-label label">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                id={field.id}
                className={`account-form__input input${
                  field.name === "phone"
                    ? " phone-mask js-form-valid-input"
                    : field.name === "new-pass"
                      ? " js-form-valid-pass"
                      : field.name === "confirm-pass"
                        ? " js-form-valid-confirm-pass"
                        : " js-form-valid-input"
                }`}
                placeholder={field.placeholder}
                autoComplete="on"
                value={values[field.name] ?? ""}
                onChange={update}
                required
              />
            </div>
          ))}
        </div>
        {saved && <p className="account-form__saved">Данные сохранены</p>}
        <button className="account-form__submit main-btn main-btn--yellow js-form-valid-submit" type="submit">
          Сохранить
        </button>
      </fieldset>
    </form>
  );
}

const paymentFields: {
  name: string;
  id: string;
  label: string;
  placeholder: string;
  type?: string;
}[] = [
  { name: "postcode", id: "postcode", label: "Почтовый индекс", placeholder: "123456", type: "number" },
  { name: "city", id: "city", label: "Город", placeholder: "Москва" },
  { name: "street", id: "street", label: "Улица", placeholder: "Моськина" },
  { name: "house", id: "house", label: "Дом", placeholder: "19" },
  { name: "front-door", id: "front-door", label: "Подъезд", placeholder: "4" },
  { name: "floor", id: "floor", label: "Этаж", placeholder: "3" },
  { name: "apartment", id: "apartment", label: "Квартира", placeholder: "34" },
];

const paymentLogos = [
  { name: "Visa", image: "/images/payment-page/payment-visa.webp" },
  { name: "Mastercard", image: "/images/payment-page/payment-mastercard.webp" },
  { name: "Maestro", image: "/images/payment-page/payment-maestro.webp" },
  { name: "МИР", image: "/images/payment-page/payment-MIR.webp" },
];

export function PaymentContent() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [paymentMethod, setPaymentMethod] = useState("card");

  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((state) => ({ ...state, [event.target.name]: event.target.value }));
  };

  return (
    <section className="column-section st-block js-form-valid">
      <div className="container">
        <div className="column-section__inner">
          <div className="column-section__body payment-section">
            <fieldset className="payment-section__fieldset" form="payment-form">
              <legend className="main-title">
                <h2>Адрес</h2>
              </legend>
              <div className="payment-section__grid">
                {paymentFields.slice(0, 7).map((field) => (
                  <div className="payment-section__input-block input-block" key={field.id}>
                    <label htmlFor={field.id} className="payment-section__label label">
                      {field.label}
                    </label>
                    <input
                      type={field.type ?? "text"}
                      name={field.name}
                      id={field.id}
                      className="payment-section__input input js-form-valid-input"
                      placeholder={field.placeholder}
                      autoComplete="on"
                      value={values[field.name] ?? ""}
                      onChange={update}
                      required
                    />
                  </div>
                ))}
                <div className="payment-section__input-block input-block">
                  <label htmlFor="phone" className="payment-section__label label">
                    <span>Телефон</span>
                    <span className="label__help label__help--phone">
                      <span className="label__help-text">
                        Укажите номер телефона для подтверждения заказа.
                      </span>
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="payment-section__input input phone-mask js-form-valid-input"
                    placeholder="+7(900)000 00 00"
                    autoComplete="on"
                    value={values.phone ?? ""}
                    onChange={update}
                    required
                  />
                </div>
                <div className="payment-section__input-block input-block">
                  <label htmlFor="mail" className="payment-section__label label">
                    Email
                  </label>
                  <input
                    type="email"
                    name="mail"
                    id="mail"
                    className="payment-section__input input js-form-valid-input"
                    placeholder="mail@mail.com"
                    autoComplete="on"
                    value={values.mail ?? ""}
                    onChange={update}
                    required
                  />
                </div>
                <div className="payment-section__input-block input-block">
                  <label htmlFor="textarea" className="payment-section__label label">
                    Сообщение
                  </label>
                  <textarea
                    className="payment-section__textarea textarea"
                    name="textarea"
                    id="textarea"
                    placeholder="Позвоните минут за 30!"
                    value={values.textarea ?? ""}
                    onChange={update}
                  ></textarea>
                </div>
              </div>
            </fieldset>
          </div>
          <div className="column-section__asside">
            <form
              action="#"
              id="payment-form"
              className="column-section__form ordering-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset>
                <legend className="ordering-section__legend">Итого</legend>
                <dl className="ordering-form__info">
                  <div className="ordering-form__info-row">
                    <dt>Количество товара</dt>
                    <dd>3 шт.</dd>
                  </div>
                  <div className="ordering-form__info-row">
                    <dt>Товаров на сумму</dt>
                    <dd className="currency">3 160</dd>
                  </div>
                  <div className="ordering-form__info-row">
                    <dt>Поставщик</dt>
                    <dd>Аксон</dd>
                  </div>
                  <div className="ordering-form__info-row">
                    <dt>Доставка</dt>
                    <dd className="currency">3 160</dd>
                  </div>
                </dl>
              </fieldset>
              <fieldset>
                <legend className="ordering-section__legend">Итого</legend>
                <span className="currency">3160</span>
              </fieldset>
              <fieldset>
                <legend className="ordering-section__legend">Способ оплаты</legend>
                <label className="ordering-form__radio radio">
                  <span className="radio__name">Картой</span>
                  <input
                    className="radio__input"
                    type="radio"
                    name="payment-method"
                    value="card"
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
                    name="payment-method"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                  />
                  <span className="radio__box"></span>
                </label>
              </fieldset>
              <button type="submit" className="ordering-form__submit main-btn main-btn--yellow js-form-valid-submit">
                Оформить заказ
              </button>
              <ul className="ordering-form__payments-list">
                {paymentLogos.map((logo) => (
                  <li key={logo.name}>
                    <a href="#" target="_blank" aria-label={logo.name}>
                      <LegacyPicture src={logo.image} alt="" />
                    </a>
                  </li>
                ))}
              </ul>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
