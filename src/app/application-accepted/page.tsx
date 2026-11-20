import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = { title: "Заявка принята" };

export default function ApplicationAcceptedPage() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-20 text-center">
      <CheckCircle2 className="mb-6 size-20 text-success" />
      <h1 className="text-4xl font-bold">Спасибо!</h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        Ваша заявка успешно отправлена. Наш менеджер свяжется с вами в ближайшее время,
        чтобы подтвердить детали заказа.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/catalog" className="btn-primary">Вернуться в каталог</Link>
        <Link href="/orders" className="btn-outline">Мои заказы</Link>
      </div>
    </main>
  );
}
