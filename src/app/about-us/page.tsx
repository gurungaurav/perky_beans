import Image from "next/image";
import heroPic from "../../../public/assets/1.jpg";
import HeroLayout from "@/layouts/heroLayout";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import pic1 from "../../../public/assets/1.jpg";
import pic2 from "../../../public/assets/2.jpg";
import pic3 from "../../../public/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import pic4 from "../../../public/assets/hero.jpg";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const content = [
    {
      title: "Our Story",
      description:
        "Perky Beans began in 2008 as a small coffee cart in the local farmers' market. Perky Beans began as a dream shared by two friends, Emma and Michael, who believed that coffee could be more than just a morning necessity—it could be an experience that brings people together and brightens their day. Within two years, we opened our first brick-and-mortar location, and we've been growing ever since.",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-lg ">
          <Image
            src={pic1.src}
            width={300}
            height={300}
            className="h-full w-full rounded-md object-cover"
            alt="Perky Beans founders at the original coffee cart"
          />
        </div>
      ),
    },
    {
      title: "Our Coffee",
      description:
        "We source our beans directly from small-scale farmers across the globe, ensuring fair compensation and sustainable practices. Each batch is carefully selected and roasted in-house to bring out the unique flavor profiles. Our commitment to quality means we never compromise on the perfect cup.",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-lg">
          <Image
            src={pic2.src}
            width={300}
            height={300}
            className="h-full w-full rounded-md object-cover"
            alt="Coffee beans being roasted in-house"
          />
        </div>
      ),
    },
    {
      title: "Our Community",
      description:
        "Perky Beans is more than just a cafe—it's a community hub. We host monthly coffee tastings, latte art workshops, and open mic nights. We believe in creating spaces where people can connect, create, and collaborate while enjoying exceptional coffee and food made with love.",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-lg">
          <Image
            src={pic3.src}
            width={300}
            height={300}
            className="h-full w-full rounded-md object-cover"
            alt="Community event at Perky Beans cafe"
          />
        </div>
      ),
    },

    {
      title: "Our Team",
      description:
        "Our baristas aren't just employees—they're coffee artists and passionate advocates for the perfect brew. Each team member undergoes extensive training in both coffee preparation and customer service. Many of our staff have been with us for years, creating a family atmosphere that extends to how we treat our customers.",
      content: (
        <div className="flex h-full w-full items-center justify-center rounded-lg">
          <Image
            src={pic4.src}
            width={300}
            height={300}
            className="h-full w-full rounded-md object-cover"
            alt="Perky Beans team of baristas"
          />
        </div>
      ),
    },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      <HeroLayout
        image={heroPic.src}
        title="About Us"
        description="Discover the story behind Perky Beans, our values, and the team that makes it all happen."
      />

      <StickyScroll content={content} contentClassName="" />

      {/* Meet Our Team */}
      {/* <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl  font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The passionate people behind your favorite cup of coffee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-full">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-green-600 mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <FooterSection
        title="Our Journey"
        description="Join us as we continue to grow, innovate, and serve our community with the best coffee experience possible. We invite you to be a part of our story."
      >
        <Button className=" px-8 py-6 text-base">Find Our Location</Button>
      </FooterSection>
    </main>
  );
}
