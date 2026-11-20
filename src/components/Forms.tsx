"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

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
