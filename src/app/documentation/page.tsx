import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Документация" };

const documents = [
  { title: "Устав общества", info: "PDF · 1,2 МБ · обновлён 12.08.2026" },
  { title: "Политика конфиденциальности", info: "PDF · 640 КБ · обновлён 03.07.2026" },
  { title: "Пользовательское соглашение", info: "PDF · 890 КБ · обновлён 21.06.2026" },
  { title: "Сертификаты соответствия", info: "PDF · 3,4 МБ · обновлён 15.05.2026" },
  { title: "Реквизиты компании", info: "PDF · 210 КБ · обновлён 10.04.2026" },
  { title: "Инструкция по возврату товара", info: "PDF · 520 КБ · обновлён 02.03.2026" },
];

export default function DocumentationPage() {
  return (
    <main>
      <div className="container-page">
        <Breadcrumbs items={[{ label: "Документация" }]} />
        <h1 className="page-title mb-8">Документация</h1>
        <div className="grid gap-4 pb-14 md:grid-cols-2">
          {documents.map((doc) => (
            <article key={doc.title} className="flex items-center gap-4 rounded border border-line bg-white p-5">
              <div className="flex size-12 shrink-0 items-center justify-center rounded bg-brand/30">
                <FileText className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-sm font-semibold">{doc.title}</h2>
                <p className="mt-1 text-xs text-muted">{doc.info}</p>
              </div>
              <button className="btn-outline shrink-0 !px-3 !py-2 text-xs">
                <Download className="size-4" /> Скачать
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
