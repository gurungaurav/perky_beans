"use client";

import { BlurFade } from "@/components/magicui/blur-fade";
import Image from "next/image";

interface GalleryImageProps {
  src: string;
  alt: string;
  caption: string;
  aspectRatio?: "landscape" | "portrait";
}

export function BlurFadeGallery({ gallery }: { gallery: GalleryImageProps[] }) {
  const processedImages = gallery.map((image) => {
    const isLandscape =
      image.aspectRatio === "landscape" || image.aspectRatio === undefined;
    return {
      url: image.src,
      alt: image.alt || "Gallery image",
      caption: image.caption,
      aspectClass: isLandscape ? "aspect-[4/3]" : "aspect-[3/4]",
    };
  });

  return (
    <section
      id="photos"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
    >
      {processedImages.map((image, idx) => (
        <BlurFade key={idx} delay={idx * 0.05} inView>
          <GalleryImage image={image} />
        </BlurFade>
      ))}
    </section>
  );
}

function GalleryImage({
  image,
}: {
  image: { url: string; alt: string; caption: string; aspectClass: string };
}) {
  return (
    <div
      className={`${image.aspectClass} overflow-hidden rounded-lg group relative`}
    >
      <Image
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        src={image.url}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white font-medium">{image.caption}</p>
      </div>
    </div>
  );
}
