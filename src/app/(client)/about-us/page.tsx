import heroPic from "../../../../public/assets/1.jpg";
import HeroLayout from "@/layouts/heroLayout";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroLayout
        image={heroPic.src}
        title="About Us"
        description="Discover the story behind Perky Beans, our values, and the team that makes it all happen."
      />

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <p className="text-lg text-gray-600 max-w-6xl mx-auto">
              At Perky Beans, we believe that coffee is more than just a drink;
              it&apos;s a way to connect with people and create memorable
              moments. Founded in 2008, our café has been a beloved spot for
              coffee enthusiasts and casual drinkers alike. Our mission is to
              provide the highest quality coffee and a warm, welcoming
              atmosphere where everyone feels at home. We source our beans from
              sustainable farms and roast them in-house to ensure every cup is
              fresh and flavorful.
            </p>
          </div>
        </div>
      </section>

      <FooterSection
        title="Our Journey"
        description="Join us as we continue to grow, innovate, and serve our community with the best coffee experience possible. We invite you to be a part of our story."
      >
        <Button className=" px-8 py-6 text-base">Find Our Location</Button>
      </FooterSection>
    </main>
  );
}
