import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

// One frame for every screenshot on the site, so light and dark captures read as one set
export default function BrowserFrame({
  src,
  alt,
  url,
  sizes,
  priority,
  crop,
  aspect = "aspect-[16/10]",
  expandable = false,
  className,
}: {
  src: StaticImageData;
  alt: string;
  url?: string;
  sizes: string;
  priority?: boolean;
  /** Crop to a window (cards) instead of showing the whole capture */
  crop?: boolean;
  /** The crop's aspect classes, 16:10 by default */
  aspect?: string;
  /** Click, tap or Enter opens the full screenshot (off inside a link, where a click follows the link) */
  expandable?: boolean;
  className?: string;
}) {
  // the full capture for the overlay (components/image-zoom), from next/image's optimizer
  const zoom = {
    "data-zoom": "",
    "data-zoom-src": `/_next/image?url=${encodeURIComponent(src.src)}&w=1920&q=80`,
    "data-zoom-width": src.width,
    "data-zoom-height": src.height,
  };
  const picture = crop ? (
    <div className={cn("relative overflow-hidden", aspect)}>
      <Image src={src} alt={alt} placeholder="blur" sizes={sizes} priority={priority} {...zoom}
        className="h-full w-full cursor-zoom-in object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
    </div>
  ) : (
    <Image src={src} alt={alt} placeholder="blur" sizes={sizes} priority={priority} {...zoom} className="h-auto w-full cursor-zoom-in" />
  );

  return (
    <div className={cn("overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        {url && <span className="ml-2 truncate text-xs text-zinc-600 dark:text-zinc-400">{url}</span>}
      </div>
      {expandable ? (
        <button type="button" data-zoom-open aria-label={`View the full screenshot: ${alt}`} className="block w-full">
          {picture}
        </button>
      ) : picture}
    </div>
  );
}
