import Image from "next/image";
import type { PhotoSlot } from "@/lib/content";

type PhotoProps = {
  photo: PhotoSlot & { width?: number; height?: number };
  className?: string;
  labeled?: boolean;
  /** Show the whole frame. Used on the portfolio, where a fixed crop was cutting photos off. */
  uncropped?: boolean;
};

export function Photo({
  photo,
  className = "",
  labeled = true,
  uncropped = false,
}: PhotoProps) {
  const natural =
    uncropped && photo.src && photo.width && photo.height
      ? { width: photo.width, height: photo.height }
      : null;

  return (
    <div
      data-photo={photo.id}
      className={`${natural ? "" : "relative overflow-hidden"} ${className}`}
      style={photo.src ? undefined : { backgroundColor: photo.tone }}
    >
      {photo.src && natural ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={natural.width}
          height={natural.height}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      ) : photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      ) : (
        <>
          <span className="sr-only">{photo.alt}</span>
          {labeled ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-stone-700"
            >
              {photo.id}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}
