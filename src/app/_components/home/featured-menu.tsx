import { Coffee, CupSoda, Salad, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import post1 from "../../../../public/assets/1.jpg";
import post2 from "../../../../public/assets/Fresh fruit juice.jpg";
import post3 from "../../../../public/assets/Fruit Salad.jpg";
import post4 from "../../../../public/assets/Breakfastset.jpg";
import Image from "next/image";

// Menu category type
type MenuCategory = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  href: string;
};

// Display-only menu categories
const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    name: "Coffee",
    description:
      "Signature espresso, pour-overs, and specialty brews made from the finest beans.",
    icon: <Coffee className="h-5 w-5 text-green-700" />,
    image: post1.src,
    href: "/menu/coffee",
  },
  {
    id: "drinks",
    name: "Drinks",
    description:
      "Refreshing teas, cold brews, smoothies, and house-made sodas for every mood.",
    icon: <CupSoda className="h-5 w-5 text-green-700" />,
    image: post2.src,
    href: "/menu/drinks",
  },
  {
    id: "salads",
    name: "Salads",
    description:
      "Fresh, vibrant salads with local greens and creative dressings.",
    icon: <Salad className="h-5 w-5 text-green-700" />,
    image: post3.src,
    href: "/menu/salads",
  },
  {
    id: "mains",
    name: "Mains",
    description:
      "Hearty mains and café classics, perfect for breakfast, lunch, or dinner.",
    icon: <Utensils className="h-5 w-5 text-green-700" />,
    image: post4.src,
    href: "/menu/mains",
  },
];

export function FeaturedMenu() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      {/* <div
        className="absolute top-0 left-0 w-full h-20 bg-green-50"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)",
        }}
      ></div>
      <div
        className="absolute bottom-0 right-0 w-full h-20 bg-green-50"
        style={{
          clipPath: "polygon(100% 100%, 0 100%, 100% 0)",
        }}
      ></div> */}

      <div className="container mx-auto px-4 relative z-10 space-y-12 md:space-y-16">
        <div className="max-w-xl mx-auto text-center">
          <span className="inline-block px-3 py-1 bg-sage-100 text-sage-800 rounded-full text-sm font-medium mb-4">
            Handcrafted with Love
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-sage-900 mb-6">
            Explore Our Menu
          </h2>
          <p className="text-lg text-gray-700">
            Discover our most loved categories, from specialty coffee to fresh
            salads and hearty mains.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {menuCategories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group bg-white rounded-xl shadow-md hover:shadow-lg border border-gray-100 transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-[20rem] w-full">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105 "
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-white/80 rounded-full p-2 shadow z-20">
                  {cat.icon}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-white text-sm">{cat.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center flex justify-center">
          <Link href="/menu" className="flex items-center">
            <Button className="px-8 py-6 text-base">View Full Menu</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
