import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../../public/assets/gal.png";
import { getGalleryData } from "@/actions/gallery-actions";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { BlurFadeGallery } from "@/app/_components/gallery";

// Add metadata for better SEO
export const metadata = {
  title: "Photo Gallery | Perky Beans Cafe Pokhara - Coffee & Mountain Views",
  description:
    "Explore the vibrant atmosphere of Perky Beans Cafe in Pokhara through our gallery. See our cozy interior, delicious coffee creations, homemade pastries, and stunning Annapurna mountain views from Lakeside.",
  keywords: [
    "Perky Beans cafe photos",
    "Pokhara coffee shop gallery",
    "Lakeside cafe interior",
    "Annapurna view cafe pictures",
    "Nepal coffee shop gallery",
    "Perky Beans food photos",
    "Pokhara cafe ambiance",
    "Fewa Lake cafe views",
    "specialty coffee photos Nepal",
    "Pokhara cafe events",
    "coffee art Pokhara",
    "mountain view cafe photos",
    "Nepali coffee experience",
    "cafe gallery Pokhara Lakeside",
  ],
  openGraph: {
    title:
      "Photo Gallery | Perky Beans Cafe - Visual Tour of Pokhara's Best Coffee Shop",
    description:
      "Discover Perky Beans Cafe in Pokhara through our photo gallery. Browse images of our mountain view coffee shop, artisan coffee, homemade food, and cozy atmosphere.",
    images: [
      {
        url: "/assets/a.jpg",
        width: 1200,
        height: 630,
        alt: "Perky Beans Cafe Gallery - Coffee and views in Pokhara",
      },
    ],
    type: "website",
  },
};

export default async function GalleryPage() {
  const { gallery } = await getGalleryData();

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Gallery"
        description="Explore the vibrant atmosphere of Perky Beans Cafe through our photo gallery. "
      />

      {/* Gallery Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4 max-w-7xl ">
          {gallery.map((item) => (
            <BlurFadeGallery key={item.id} gallery={item.images} />
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            headline: "Perky Beans Cafe Photo Gallery",
            description:
              "A collection of photos showcasing Perky Beans Cafe in Pokhara, Nepal - including our interior, coffee creations, food, and mountain views.",
            about: {
              "@type": "CafeOrCoffeeShop",
              name: "Perky Beans Cafe",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Lakeside Road",
                addressLocality: "Pokhara",
                addressRegion: "Gandaki Province",
                postalCode: "33700",
                addressCountry: "NP",
              },
            },
            image: gallery.flatMap((item) =>
              item.images.map((img) => ({
                "@type": "ImageObject",
                contentUrl: img.src,
                description: img.caption || "Perky Beans Cafe in Pokhara",
              }))
            ),
          }),
        }}
      />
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
