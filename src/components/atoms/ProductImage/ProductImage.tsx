import Image from "next/image";

import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string;
  alt: string;
  /** Rendered width hints for the responsive image, e.g. "(min-width: 1024px) 25vw, 50vw". */
  sizes: string;
  /** Classes for the frame: aspect ratio, rounding, border, shadow. */
  className?: string;
  /** Classes for the image itself, e.g. hover zoom or a fade-in. */
  imageClassName?: string;
  /** Preload the largest image above the fold. */
  hero?: boolean;
};

/** A photo that fills its frame. The frame keeps a soft pink background while the photo loads. */
export function ProductImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  hero = false,
}: ProductImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
        {...(hero ? { preload: true, fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}
