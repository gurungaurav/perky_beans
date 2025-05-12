"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import bill from "../../public/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import Link from "next/link";
import heroPic from "../../public/assets/hero.jpg";
import QuickInfo from "./_components/home/quick-info";
import { Testimonials } from "./_components/home/testimonials";
import ProductCard from "@/components/productCard";
import post1 from "../../public/assets/1.jpg";
import post2 from "../../public/assets/2.jpg";
import post3 from "../../public/assets/sasa.jpg";
import post4 from "../../public/assets/ssss.jpg";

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

        {/* Newsletter */}
        <section className="py-16 bg-green-950 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl  font-bold mb-4">
                Join Our Community
              </h2>
              <p className="text-lg mb-8">
                Subscribe to our newsletter for exclusive offers, new menu
                items, and café events.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-3 rounded-md flex-1 text-black bg-white"
                  required
                />
                <Button className=" px-8 py-6 text-base">Subscribe</Button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// Coffee product type definition
type CoffeeProduct = {
  id: number;
  name: string;
  origin: string;
  roastLevel: string;
  price: number;
  rating: number;
  description: string;
  image: string;
};

// Sample coffee products data
const coffeeProducts: CoffeeProduct[] = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    origin: "Ethiopia",
    roastLevel: "Light",
    price: 16.99,
    rating: 4.8,
    description:
      "Bright and fruity with notes of citrus, berries, and floral undertones.",
    image: bill,
  },
  {
    id: 2,
    name: "Colombian Supremo",
    origin: "Colombia",
    roastLevel: "Medium",
    price: 14.99,
    rating: 4.6,
    description:
      "Well-balanced with caramel sweetness, nutty notes, and mild acidity.",
    image: post1,
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    roastLevel: "Dark",
    price: 15.99,
    rating: 4.7,
    description: "Full-bodied with earthy, herbal notes and low acidity.",
    image: post2,
  },
  {
    id: 4,
    name: "Guatemalan Antigua",
    origin: "Guatemala",
    roastLevel: "Medium",
    price: 17.99,
    rating: 4.9,
    description:
      "Complex flavor with chocolate notes, spicy undertones, and smooth finish.",
    image: post3,
  },
];

export function CoffeeProductsSlider() {
  // Render star rating
  const renderRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star
            key={i}
            className="h-4 w-4 fill-amber-500 text-amber-500 half-filled"
          />
        );
      } else {
        stars.push(<Star key={i} className="h-4 w-4 text-muted-foreground" />);
      }
    }

    return stars;
  };

  return (
    <div className="w-full py-12 px-6 sm:px-10 md:px-20 ">
      <div className="">
        <div className="flex flex-col items-center space-y-3 text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl text-green-800">
            Premium Coffee Selection
          </h2>
          <p className="max-w-[600px] text-sm text-muted-foreground text-[#8b7e74]">
            Discover our carefully curated collection of specialty coffees from
            around the world.
          </p>
        </div>

        {/* shadcn/ui Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="">
            {coffeeProducts.map((product) => (
              <CarouselItem
                key={product.id}
                className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
              >
                {" "}
                <div className="overflow-hidden transition-all duration-200 hover:shadow-md h-full cursor-pointer border rounded-md">
                  <div className="relative overflow-hidden bg-[#e6ddd6] h-52">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105 w-full h-full"
                    />
                    <Badge className="absolute top-2 right-2 bg-[#5c3d2e] hover:bg-[#4a3121] text-xs">
                      {product.roastLevel}
                    </Badge>
                  </div>
                  <div className="p-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-sm text-[#3c2a21] line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="font-semibold text-xs">
                          NPR {product.price.toFixed(2)}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Origin: {product.origin}
                      </p>
                      <div className="flex items-center space-x-0.5">
                        {renderRating(product.rating)}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({product.rating})
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1 h-8">
                        {product.description}
                      </p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="cursor-pointer" />
          <CarouselNext className="cursor-pointer" />
          {/* <div className="flex justify-center mt-4 space-x-2">
            <CarouselPrevious className="relative inset-0 translate-y-0 bg-[#5c3d2e] hover:bg-[#4a3121] text-white h-8 w-8" />
            <CarouselNext className="relative inset-0 translate-y-0 bg-[#5c3d2e] hover:bg-[#4a3121] text-white h-8 w-8" />
          </div> */}
        </Carousel>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
      <Image
        src={heroPic}
        alt="Perky Beans Café interior"
        fill
        className="object-cover"
        priority
      />
      <section className="relative"></section>
      <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-start">
        <div className="max-w-2xl animate-fadeIn">
          <span className="inline-block px-4 py-1 mb-6 text-sm font-medium bg-white/10 backdrop-blur-sm text-white rounded-md">
            Established 2008
          </span>
          <h1 className=" text-4xl  sm:text-5xl md:text-6xl  font-bold text-white mb-6 leading-tight">
            Where Coffee <span className="text-sage-300">Meets</span> Community
          </h1>
          <p className="text-lg md:text-2xl text-white/90 max-w-xl mb-10 leading-relaxed">
            A cozy retreat serving specialty coffee and homemade treats in the
            heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 ">
            <Button
              asChild
              size="lg"
              className=" text-white px-8 py-6 text-base "
            >
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white/10 px-8 py-6 text-base"
            >
              <Link href="/contact">Find Us</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/40 to-transparent z-5"></div>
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
              2015, we've been serving specialty coffee and homemade treats made
              with love and the finest ingredients.
            </p>
            <p className="text-lg text-gray-700 ">
              Our rustic-chic café offers a cozy retreat from the hustle and
              bustle of everyday life. Whether you're catching up with friends,
              working remotely, or simply enjoying a moment of solitude, we're
              here to make your experience memorable.
            </p>
            <div className="flex justify-center lg:justify-start pt-6 lg:mt-0">
              <Button size={"lg"} className="px-8 py-6 text-base">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedMenu() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div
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
      ></div>

      <div className="container mx-auto px-4 relative z-10 space-y-12 md:space-y-16">
        <div className="max-w-xl mx-auto text-center ">
          <span className="inline-block px-3 py-1 bg-sage-100 text-sage-800 rounded-full text-sm font-medium mb-4">
            Handcrafted with Love
          </span>
          <h2 className="text-3xl md:text-5xl  font-bold text-sage-900 mb-6">
            Our Menu Highlights
          </h2>
          <p className="text-lg text-gray-700">
            Discover our most loved coffee creations and homemade treats,
            crafted with care using the finest ingredients from local suppliers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {coffeeProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              origin={product.origin}
              roastLevel={product.roastLevel}
              price={product.price}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>

        <div className="text-center ">
          <Button className="  px-8 py-6 text-base">
            <Link href="/menu" className="flex  items-center  ">
              View Full Menu
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const featuredItems = [
  {
    name: "Signature Latte",
    description:
      "Our house specialty with vanilla and caramel notes, topped with artisanal foam art",
    price: "$5.25",
    image: "/placeholder.svg?height=400&width=400&text=Latte",
    tag: "Bestseller",
  },
  {
    name: "Avocado Toast",
    description:
      "Locally-sourced sourdough with smashed avocado, heirloom tomatoes and microgreens",
    price: "$9.50",
    image: "/placeholder.svg?height=400&width=400&text=Avocado+Toast",
    tag: "Vegan",
  },
  {
    name: "Blueberry Muffin",
    description:
      "Freshly baked with organic wild blueberries and topped with a crunchy streusel",
    price: "$4.25",
    image: "/placeholder.svg?height=400&width=400&text=Muffin",
    tag: "Homemade",
  },
  {
    name: "Cold Brew",
    description:
      "Small-batch steeped for 18 hours for a smooth, rich finish with chocolate notes",
    price: "$5.00",
    image: "/placeholder.svg?height=400&width=400&text=Cold+Brew",
    tag: "Refreshing",
  },
];
