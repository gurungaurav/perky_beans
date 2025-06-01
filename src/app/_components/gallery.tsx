"use client";

import { BlurFade } from "@/components/magicui/blur-fade";
import Image from "next/image";
import { useState } from "react";

interface GalleryImageProps {
  src: string;
  alt: string;
  caption: string;
  aspectRatio?: "landscape" | "portrait";
}

export function BlurFadeGallery({ gallery }: { gallery: GalleryImageProps[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const handleImageClick = (img: {
    src: string;
    alt: string;
    caption?: string;
  }) => {
    setSelected(img);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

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
    <>
      <section
        id="photos"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
      >
        {processedImages.map((image, idx) => (
          <BlurFade key={idx} delay={idx * 0.05} inView>
            <GalleryImage
              image={image}
              onClick={() =>
                handleImageClick({
                  alt: image.alt,
                  src: image.url,
                  caption: image.caption,
                })
              }
            />
          </BlurFade>
        ))}
      </section>

      {/* Lightbox Modal */}
      {open && selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className=" max-w-6xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              width={1920}
              height={1080}
              className="h-full object-contain  max-h-[80vh] "
              priority
            />
            {selected.caption && (
              <div className="mt-4 text-white text-center">
                <p className="text-lg font-medium">{selected.caption}</p>
              </div>
            )}
            <button
              className="absolute top-4 right-4 cursor-pointer text-white bg-black/50 rounded-full p-2 hover:bg-black/75 transition-colors"
              onClick={handleClose}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function GalleryImage({
  image,
  onClick,
}: {
  image: { url: string; alt: string; caption: string; aspectClass: string };
  onClick: () => void;
}) {
  return (
    <div
      className={`${image.aspectClass} overflow-hidden rounded-lg group relative cursor-pointer`}
      onClick={onClick}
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
