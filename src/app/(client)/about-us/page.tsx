import heroPic from "../../../../public/assets/1.jpg";
import HeroLayout from "@/layouts/heroLayout";
import Find from "@/app/_components/find";
import old from "../../../../public/assets/Perky_beans_old.jpg";
import recent from "../../../../public/assets/gallery1.jpg";
import Image from "next/image";

// Add page-specific metadata
export const metadata = {
  title: "About Us | Perky Beans Cafe - Coffee with a View in Pokhara",
  description:
    "Discover the story behind Perky Beans - Pokhara's premier coffee destination since 2008. Learn about our sustainable sourcing, community values, and the team that brings you Nepal's finest coffee experience with Annapurna mountain views.",
  keywords: [
    "Perky Beans story",
    "coffee shop Pokhara history",
    "sustainable coffee Nepal",
    "Perky Beans team",
    "coffee cafe Lakeside",
    "specialty coffee mission",
    "Pokhara cafe since 2008",
    "artisan coffee Pokhara",
    "local coffee shop Nepal",
    "coffee culture Pokhara",
    "responsible coffee sourcing",
    "Annapurna view cafe history",
  ],
};

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Schema.org markup for better SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            mainEntity: {
              "@type": "LocalBusiness",
              name: "Perky Beans Cafe",
              image: "https://www.perkybeanscafe.com/assets/1.jpg",
              telephone: "+977-61-XXXXXX",
              email: "hello@perkybeanspokhara.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Lakeside Road",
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
              description:
                "Founded in 2008, Perky Beans is a specialty coffee shop in Pokhara Lakeside offering sustainable, in-house roasted coffee with Annapurna mountain views.",
              slogan: "Coffee with a View",
              foundingDate: "2008",
              foundingLocation: "Pokhara, Nepal",
              priceRange: "$$",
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
            },
          }),
        }}
      />

      <HeroLayout
        image={heroPic.src}
        title="About Us"
        description="Discover the story behind Perky Beans, our values, and the team that makes it all happen in the heart of Pokhara."
      />

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-10">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600  mx-auto mb-8">
              Since 2008, Perky Beans has been a beloved fixture in Lakeside,
              offering locally sourced coffee. Its cozy, artistic atmosphere
              features both indoor and outdoor seating. The discreet yet
              friendly staff efficiently serves a menu of Western and local
              dishes. Popular choices include fruits salad,smoothie
              bowl,pancakes, avocado toast,Chapatti Wrap and set breakfasts. Our
              milkshakes ,Smoothies and cold brew, served in generous pitchers,
              are also highly recommended. Reasonably priced and easily
              accessible, Perky Beans remains a favorite among tourists and
              locals.
            </p>
            {/* <p className="text-lg text-gray-600 max-w-6xl mx-auto">
              Located with stunning views of the Annapurna mountain range, our
              café combines Nepal&apos;s rich cultural heritage with modern
              coffee craftsmanship. Every day, locals and travelers from around
              the world gather at Perky Beans to enjoy exceptional coffee while
              taking in the natural beauty that surrounds us.
            </p> */}
          </div>
          <ol className="relative border-l-4 border-green-200  mx-auto">
            {/* Old Perky Beans */}
            <li className="mb-16 ml-6 flex flex-col md:flex-row items-center md:items-start">
              <span className="absolute -left-5 flex items-center justify-center w-10 h-10 bg-green-100 rounded-full ring-4 ring-white">
                <span className="block w-4 h-4 bg-green-600 rounded-full"></span>
              </span>
              <Image
                src={old}
                alt="Perky Beans in 2008"
                className="rounded-xl shadow border border-green-200 mr-2"
                width={220}
                height={220}
                style={{ objectFit: "cover" }}
                priority
              />
              <div>
                <h3 className="text-xl font-semibold text-green-800 mb-2 ">
                  2008: The Beginning
                </h3>
                <p className="text-gray-700">
                  Perky Beans opened its doors in 2008 as a cozy, artsy coffee
                  spot in Lakeside, Pokhara. With a passion for local beans and
                  a welcoming vibe, it quickly became a favorite for both locals
                  and travelers.
                </p>
              </div>
            </li>
            {/* Current Perky Beans */}
            <li className="ml-6 flex flex-col md:flex-row items-center md:items-start">
              <span className="absolute -left-5 flex items-center justify-center w-10 h-10 bg-green-100 rounded-full ring-4 ring-white">
                <span className="block w-4 h-4 bg-green-600 rounded-full"></span>
              </span>
              <Image
                src={recent}
                alt="Perky Beans today"
                className="rounded-xl shadow border border-green-200 mr-2"
                width={220}
                height={220}
                style={{ objectFit: "cover" }}
              />
              <div>
                <h3 className="text-xl font-semibold text-green-800 mb-2 ">
                  Today: A Modern Classic
                </h3>
                <p className="text-gray-700">
                  Now, Perky Beans is a vibrant, plant-filled café with a
                  diverse menu, specialty coffee, and stunning Annapurna views.
                  We’re proud to be a Pokhara landmark, serving the community
                  and visitors from around the world.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <Find />
    </main>
  );
}
