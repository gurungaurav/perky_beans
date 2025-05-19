import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../public/assets/a.jpg";
import { getGalleryData } from "@/actions/gallery-actions";
import { BlurFade } from "@/components/magicui/blur-fade";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Instagram } from "lucide-react";

export default async function GalleryPage() {
  const { gallery } = await getGalleryData();

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Gallery"
        description="Explore our cozy café, delicious food, and vibrant events."
      />

      {/* Gallery Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4 max-w-7xl ">
          {gallery.map((item) => (
            <BlurFadeGallery key={item.id} gallery={item.images} />
          ))}
        </div>
      </section>
      <FooterSection
        title="Join us for a cozy experience!"
        description="Follow us on social media to stay updated with our latest events and offers."
      >
        <Button className=" px-8 py-6 text-base">
          <Link
            href="https://www.instagram.com/perkybeanscafe/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            View More On
            <Instagram className="h-6 w-6 " />
          </Link>
        </Button>
      </FooterSection>
    </main>
  );
}

interface GalleryImageProps {
  // image: {
  src: string;
  alt: string;
  caption: string;
  // }[];
} /* eslint-disable @next/next/no-img-element */

export function BlurFadeGallery({ gallery }: { gallery: GalleryImageProps[] }) {
  const images = gallery.map((image, i) => {
    const isLandscape = i % 2 === 0;
    const width = isLandscape ? 800 : 600;
    const height = isLandscape ? 600 : 800;
    return {
      url: `${image.src}`,
      width,
      height,
      alt: `Random stock image ${i + 1}`,
      aspectRatio: isLandscape ? "aspect-[4/3]" : "aspect-[3/4]",
      caption: image.caption,
    };
  });

  return (
    <section id="photos">
      <div className="columns-2 gap-4 sm:columns-3">
        {images.map((image, idx) => (
          <BlurFade key={image.url + idx} delay={0.25 + idx * 0.05} inView>
            <div
              className={`mb-4 ${image.aspectRatio} overflow-hidden rounded-lg group relative `}
            >
              <Image
                className="size-full object-cover  transition-transform duration-300 group-hover:scale-105"
                src={image.url}
                alt={image.alt}
                width={image.width}
                height={image.height}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-medium">{image.caption}</p>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
