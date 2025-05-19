import { Button } from "@/components/ui/button";
import Image from "next/image";
import bill from "../../public/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import Link from "next/link";
import QuickInfo from "./_components/home/quick-info";

import post1 from "../../public/assets/1.jpg";
import post2 from "../../public/assets/2.jpg";
import post3 from "../../public/assets/sasa.jpg";
import post4 from "../../public/assets/ssss.jpg";
import HeroSection from "./_components/home/hero";
import { FeaturedMenu } from "./_components/home/featured-menu";
import Testimonials from "./_components/home/testimonials";
import FooterSection from "@/components/footerSection";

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
  // const blogs = getBlogPosts();

  return (
    <div className="flex flex-col min-h-screen w-full ">
      {" "}
      {/* navbar section */}
      <main className=" ">
        <HeroSection />
        <QuickInfo />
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

        <FooterSection
          title="Stay Updated with PerkyBeans"
          description=" Join our community and be the first to know about new blog posts,
                      upcoming events, and special promotions."
        >
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="px-4 py-3 rounded-md flex-1 text-black bg-white"
              required
            />
            <Button className=" px-8 py-6 text-base">Subscribe</Button>
          </form>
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
              Our Story
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Perky Beans was born from a passion for exceptional coffee and a
              desire to create a warm, welcoming space for our community. Since
              2015, we&apos;ve been serving specialty coffee and homemade treats
              made with love and the finest ingredients.
            </p>
            <p className="text-lg text-gray-700 ">
              Our rustic-chic café offers a cozy retreat from the hustle and
              bustle of everyday life. Whether you&apos;re catching up with
              friends, working remotely, or simply enjoying a moment of
              solitude, we&apos;re here to make your experience memorable.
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
