import type { ImgHTMLAttributes, ReactNode } from "react";

/** Возвращает путь к jpg/png-версии картинки (webp — основная версия). */
export function pictureSrc(webp: string): string {
  if (webp.startsWith("/images/icons/")) return webp.replace(/\.webp$/, ".png");
  if (webp.includes("/temp/index/pop-")) return webp.replace(/\.webp$/, ".png");
  if (webp.includes("/catalog-page/") && !webp.includes("hero-bg")) {
    return webp.replace(/\.webp$/, ".png");
  }
  return webp.replace(/\.webp$/, ".jpg");
}

type PictureProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  imgProps?: ImgHTMLAttributes<HTMLImageElement>;
  children?: ReactNode;
};

/** <picture>: source webp + img jpg/png. */
export default function Picture({
  src,
  alt,
  className,
  imgClassName,
  imgProps,
  children,
}: PictureProps) {
  return (
    <picture className={className}>
      <source srcSet={src} type="image/webp" />
      <img src={pictureSrc(src)} alt={alt} className={imgClassName} loading="lazy" {...imgProps} />
      {children}
    </picture>
  );
}
