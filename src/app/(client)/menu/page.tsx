import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../../public/assets/Breakfast Set.jpg";
import Image from "next/image";
import menu1 from "../../../../public/assets/Perky Beans_Menu 2025=Single_A3 Size_page-0001.jpg";
import menu2 from "../../../../public/assets/Perky Beans_Menu 2025=Single_A3 Size_page-0002.jpg";
import MenuFooterSection from "@/app/_components/menu/footer";

export const metadata = {
  title: "Menu | Perky Beans Cafe - Menu",
  description:
    "Explore the Perky Beans Cafe menu: organic Nepali coffee, breakfast sets, smoothie bowls, burgers, and more. Download or share our full menu from Lakeside, Pokhara.",
  openGraph: {
    title: "Menu | Perky Beans Cafe",
    description:
      "Discover our organic coffee, breakfast, and all-day menu at Perky Beans Cafe, Lakeside Pokhara. Download or share our menu.",
    url: "https://www.perkybeanscafe.com/menu",
    images: [
      {
        url: heroPic.src,
        width: 1200,
        height: 630,
        alt: "Perky Beans Cafe Menu",
      },
    ],
    type: "website",
  },
  alternates: {
    canonical: "https://www.perkybeanscafe.com/menu",
  },
  keywords: [
    "Perky Beans Cafe menu",
    "Pokhara cafe menu",
    "organic coffee Pokhara",
    "breakfast Pokhara",
    "smoothie bowls Pokhara",
    "Nepali cafe menu",
    "Lakeside Pokhara food",
  ],
};

export default async function MenuPage() {
  return (
    <main className="flex flex-col min-h-screen ">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Menu",
            name: "Perky Beans Cafe Menu",
            description:
              "Organic Nepali coffee, breakfast sets, smoothie bowls, burgers, and more at Perky Beans Cafe, Lakeside Pokhara.",
            hasMenuSection: [
              {
                "@type": "MenuSection",
                name: "Breakfast & All Day",
                image: menu1.src,
              },
              {
                "@type": "MenuSection",
                name: "Lunch & Drinks",
                image: menu2.src,
              },
            ],
            url: "https://www.perkybeanscafe.com/menu",
            provider: {
              "@type": "Restaurant",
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
          }),
        }}
      />

      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Our Menu"
        description="Explore our diverse menu featuring organic Nepali coffee, delicious breakfast sets, smoothie bowls, and more. "
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto p-4">
        <Image
          src={menu1}
          alt="Menu Page 1"
          className="w-full h-auto object-cover rounded-lg shadow-md border"
          width={1200}
          height={600}
        />
        <Image
          src={menu2}
          alt="Menu Page 2"
          className="w-full h-auto object-cover rounded-lg shadow-md border"
          width={1200}
          height={600}
        />
      </div>

      <MenuFooterSection />
    </main>
  );
}
