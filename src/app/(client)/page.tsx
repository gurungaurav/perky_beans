import { Button } from "@/components/ui/button";
import Image from "next/image";
import bill from "../../../public/assets/Coffee.jpg";
import Link from "next/link";
import post1 from "../../../public/assets/Breakfast Set.jpg";
import post2 from "../../../public/assets/Brown bread and eggs.jpg";
import post3 from "../../../public/assets/Burger.jpg";
import post4 from "../../../public/assets/Chapati wrap.jpg";
import HeroSection from "../_components/home/hero";
import Testimonials from "../_components/home/testimonials";
import { FeaturedMenu } from "../_components/home/featured-menu";
import NewsLetter from "../_components/news-letter";
import FooterSection from "@/components/footerSection";

export const metadata = {
  title:
    "Perky Beans Cafe | Best Coffee in Pokhara Lakeside with Annapurna Views",
  description:
    "Specialty coffee, homemade pastries & stunning Fewa Lake views at Perky Beans - Pokhara's coziest coffee shop near Hallan Chowk. Open daily 7AM-8PM with authentic Nepali organic coffee and mountain vistas.",
  keywords: [
    "Perky Beans Pokhara",
    "best coffee Lakeside Pokhara",
    "Pokhara cafe with mountain view",
    "coffee shop Hallan Chowk",
    "Fewa Lake cafe",
    "where to drink coffee Pokhara",
    "breakfast spot Lakeside",
    "Annapurna view coffee shop",
    "organic Nepali coffee",
    "tourist cafe Pokhara",
    "Center Point Lakeside cafe",
    "coffee with mountain views Nepal",
    "homemade pastries Pokhara",
    "specialty coffee Gandaki",
    "best brunch Pokhara",
  ],
};

const instagramPosts = [
  {
    id: 1,
    image: post1,
    caption: "Our barista crafting the perfect latte art.",
  },
  {
    id: 2,
    image: post2,
    caption: "Freshly baked pastries ready for you.",
  },
  {
    id: 3,
    image: post3,
    caption: "A cozy corner of our café, perfect for reading.",
  },
  {
    id: 4,
    image: post4,
    caption: "Join us for our weekend coffee tasting event!",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full ">
      {" "}
      {/* navbar section */}
      <main className=" ">
        {/* Schema markup for local business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
              name: "Perky Beans Cafe",
              image: [
                "https://www.perkybeanscafe.com/assets/1.jpg",
                "https://www.perkybeanscafe.com/assets/2.jpg",
                "https://www.perkybeanscafe.com/assets/logo.jpg",
              ],
              "@id": "https://www.perkybeanscafe.com",
              url: "https://www.perkybeanscafe.com",
              telephone: "+977-61-XXXXXX",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Hallan Chowk, Center Point Lakeside",
                addressLocality: "Pokhara",
                addressRegion: "Gandaki Province",
                postalCode: "33700",
                addressCountry: "NP",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 28.2127396,
                longitude: 83.9467529,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "07:00",
                  closes: "20:00",
                },
              ],
              servesCuisine: [
                "Coffee",
                "Breakfast",
                "Pastries",
                "Nepali Coffee",
              ],
              menu: "https://www.perkybeanscafe.com/menu",
              acceptsReservations: "True",
              hasMap:
                "https://www.google.com/maps/place/Perky+Beans/@28.2127396,83.9467529,15z/",
              potentialAction: {
                "@type": "OrderAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://www.perkybeanscafe.com/contact-us",
                  inLanguage: "en-US",
                  actionPlatform: [
                    "http://schema.org/DesktopWebPlatform",
                    "http://schema.org/IOSPlatform",
                    "http://schema.org/AndroidPlatform",
                  ],
                },
                deliveryMethod: [
                  "http://purl.org/goodrelations/v1#DeliveryModePickUp",
                ],
              },
              sameAs: [
                "https://www.instagram.com/perkybeanscafe",
                "https://www.facebook.com/perkybeanscafe",
                "https://www.tripadvisor.com/Restaurant_Review-g293891-d4006104-Reviews-Perky_Beans_Cafe-Pokhara_Gandaki_Zone_Western_Region.html",
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "245",
              },
            }),
          }}
        />
        <HeroSection />
        {/* <QuickInfo /> */}
        <AboutSection />
        <FeaturedMenu />
        <Testimonials />
        {/* Instagram Feed */}
        <section className="py-16 ">
          <div className="container mx-auto px-4 space-y-12 md:space-y-16">
            <div className="text-center ">
              <h2 className="text-3xl md:text-4xl  font-bold  mb-4">
                Follow Our Journey
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Join us on Instagram for daily doses of coffee inspiration,
                behind-the-scenes moments, and special announcements.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {instagramPosts.map((item) => (
                <div
                  key={item.id}
                  className="relative aspect-square overflow-hidden rounded-lg"
                >
                  <Image
                    src={item.image}
                    alt={`Instagram post ${item.caption}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw" // Add appropriate sizes
                    quality={85} // Reduce quality slightly
                    priority={false} // Only for above-the-fold images
                  />
                </div>
              ))}
            </div>
            <div className="text-center ">
              <Button className="  px-8 py-6 text-base">
                <Link href="/gallery" className="flex  items-center  ">
                  View more on Gallery
                </Link>
              </Button>
            </div>
          </div>
        </section>
        {/* <div id="TA_selfserveprop658" class="TA_selfserveprop">
          <ul id="jBpCqNXV4X" class="TA_links X0sevYS0">
            <li id="ksopg833mjwb" class="jOJZShMv4">
              <a
                target="_blank"
                href="https://www.tripadvisor.com/Restaurant_Review-g293891-d4006104-Reviews-Perky_Beans_Cafe-Pokhara_Gandaki_Zone_Western_Region.html"
              >
                <img
                  src="https://www.tripadvisor.com/img/cdsi/img2/branding/v2/Tripadvisor_lockup_horizontal_secondary_registered-11900-2.svg"
                  alt="TripAdvisor"
                />
              </a>
            </li>
          </ul>
        </div>
        <script
          async
          src="https://www.jscache.com/wejs?wtype=selfserveprop&amp;uniq=658&amp;locationId=4006104&amp;lang=en_US&amp;rating=true&amp;nreviews=4&amp;writereviewlink=true&amp;popIdx=true&amp;iswide=true&amp;border=true&amp;display_version=2"
          data-loadtrk
          onLoad="this.loadtrk=true"
        ></script> */}

        <FooterSection
          title="Stay Updated with PerkyBeans"
          description=" Join our community and be the first to know about new blog posts,
        upcoming events, and special promotions."
        >
          <NewsLetter />
        </FooterSection>
      </main>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="py-16 bg-green-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <h2 className="block lg:hidden text-3xl md:text-5xl  font-bold text-sage-900 ">
            Our Story
          </h2>
          <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
            <Image
              src={bill}
              alt="Barista preparing coffee"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="hidden lg:block text-3xl md:text-5xl  font-bold text-sage-900 ">
              Perks You Up
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Grown and harvested in the hills of mid western region of Nepal,
              our organic coffee beans have a distinct Nepali flavor. Of an
              Arabica family, roasted to medium, our beans have good body, low
              acidity, mellow sweetness and a well balanced strong flavor. Enjoy
              our Nepali coffee beans.
            </p>

            <div className="flex justify-center lg:justify-start pt-6 lg:mt-0">
              <Button size={"lg"} className="px-8 py-6 text-base">
                <Link href="/about-us">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
