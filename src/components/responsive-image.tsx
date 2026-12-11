/* eslint-disable @next/next/no-img-element */
import type { MediaImage } from "@/content/media";
import { cn } from "@/lib/utils";

export function ResponsiveImage({
  image,
  sizes = "100vw",
  className,
  priority = false,
}: {
  image: MediaImage;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const srcSet = image.widths
    .map((width) => `${image.base}-${width}.webp ${width}w`)
    .join(", ");

  const fallbackWidth = image.widths.includes(960)
    ? 960
    : image.widths[image.widths.length - 1];

  return (
    <img
      src={`${image.base}-${fallbackWidth}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

export function ImageFigure({
  image,
  sizes = "100vw",
  priority = false,
  className,
  frameClassName,
  imageClassName,
}: {
  image: MediaImage;
  sizes?: string;
  priority?: boolean;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
}) {
  return (
    <figure className={className}>
      <div
        className={cn(
          "overflow-hidden rounded-card border border-steel/70 bg-deepslate",
          frameClassName,
        )}
      >
        <ResponsiveImage
          image={image}
          sizes={sizes}
          priority={priority}
          className={cn("w-full", imageClassName ?? "h-auto")}
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-3 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
