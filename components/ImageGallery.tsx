import Image from "next/image";
import { publicPath } from "@/lib/site-path";

type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  ratio?: "default" | "compact" | "wide" | "portrait";
  width?: number;
  height?: number;
};

const RATIO_CLASSES: Record<NonNullable<GalleryImage["ratio"]>, string> = {
  default: "aspect-[4/3]",
  compact: "aspect-[16/10]",
  wide: "aspect-[16/9]",
  portrait: "aspect-[9/16]",
};

type ImageGalleryProps = {
  images: GalleryImage[];
  label?: string;
  columns?: 2 | 3;
  objectPosition?: "top" | "center";
};

export default function ImageGallery({
  images,
  label = "Image gallery",
  columns = 2,
  objectPosition = "top",
}: ImageGalleryProps) {
  if (images.length === 0) return null;

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} gap-4`}
      role="group"
      aria-label={label}
    >
      {images.map((image, idx) => {
        const ratio = image.ratio ?? "default";
        return (
          <figure key={image.src} className="bryl-card group overflow-hidden flex flex-col">
            <div className={`${RATIO_CLASSES[ratio]} overflow-hidden border-b border-gray-200 bg-gray-100`}>
              <Image
                src={publicPath(image.src)}
                alt={image.alt}
                width={image.width ?? 1600}
                height={image.height ?? 1200}
                className={`h-full w-full object-cover ${
                  objectPosition === "center" ? "object-center" : "object-top"
                } transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]`}
              />
            </div>
            {image.caption && (
              <figcaption className="px-3.5 py-2.5 flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] text-gray-500">{image.caption}</span>
                <span className="font-mono text-[9.5px] text-gray-400 tabular shrink-0">
                  0{idx + 1}
                </span>
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
