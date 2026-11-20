import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-20 text-center">
      <p className="text-[120px] font-bold leading-none text-brand/50 md:text-[180px]">404</p>
      <h1 className="-mt-6 text-2xl font-bold md:text-3xl">Страница не найдена</h1>
      <p className="mt-4 max-w-md text-ink-soft">
        Кажется, вы забрели не туда. Скорее всего, страница была перемещена или удалена.
      </p>
      <Link href="/" className="btn-primary mt-8">На главную</Link>
    </main>
  );
}
