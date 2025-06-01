import { Button } from "@/components/ui/button";
import Link from "next/link";
import post1 from "../../../../public/assets/Coffee.jpg";
import post2 from "../../../../public/assets/Fresh fruit juice.jpg";
import post3 from "../../../../public/assets/Fruit Salad.jpg";
import post4 from "../../../../public/assets/Breakfastset.jpg";
import post5 from "../../../../public/assets/puri-tarkari.jpg";
import post6 from "../../../../public/assets/Sandwich.jpg";
import post7 from "../../../../public/assets/Pancake with seasonal fruits cocktail.jpg";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Menu category type
type MenuCategory = {
  id: string;
  name: string;
  image: string;
};

// Display-only menu categories
const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    name: "Coffee",
    image: post1.src,
  },
  {
    id: "drinks",
    name: "Drinks",
    image: post2.src,
  },
  {
    id: "salads",
    name: "Salads",
    image: post3.src,
  },
  {
    id: "wraps",
    name: "Wraps",
    image: post4.src,
  },
  {
    id: "puri-tarkari",
    name: "Puri Tarkari",
    image: post5.src,
  },
  {
    id: "Sandwiches",
    name: "Sandwiches",
    image: post6.src,
  },
  {
    id: "pancakes",
    name: "Pancakes",
    image: post7.src,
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
            Discover a delightful selection of coffee, drinks, salads, and mains
            crafted with the freshest ingredients.
          </p>
        </div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"> */}
        <Carousel opts={{ loop: true }} className=" relative">
          <CarouselContent>
            {menuCategories.map((cat) => (
              <CarouselItem
                key={cat.id}
                className="w-full md:basis-1/2 lg:basis-1/4 "
              >
                <div
                  // key={cat.id}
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

                    {/* Hover overlay */}
                    {/* <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-white text-sm">{cat.description}</p>
                </div> */}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
          <div className=" md:hidden z-20 absolute -bottom-8 left-1/2  ">
            {/* Centered carousel controls for mobile */}
            <CarouselPrevious className="" />
            <CarouselNext className="" />
          </div>
        </Carousel>
      </div>

      <div className="text-center flex justify-center mt-16">
        <Link href="/menu" className="flex items-center">
          <Button className="px-8 py-6 text-base">View Full Menu</Button>
        </Link>
      </div>
      {/* </div> */}
    </section>
  );
}
