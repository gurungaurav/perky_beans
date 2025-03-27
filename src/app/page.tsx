"use client";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/ui/navbar";
import Image from "next/image";
import bill from "@/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import Footer from "@/components/ui/footer";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Review from "@/components/ui/review";

// Sample data
const featuredProducts = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    description:
      "Bright, fruity notes with a floral aroma. Medium roast with hints of citrus and berries.",
    price: 16.99,
    rating: 4.8,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 2,
    name: "Colombian Supremo",
    description:
      "Well-balanced with a smooth, rich flavor. Medium-dark roast with caramel sweetness.",
    price: 15.99,
    rating: 4.7,
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    description:
      "Bold, earthy flavor with low acidity. Dark roast with notes of chocolate and spice.",
    price: 17.99,
    rating: 4.9,
    image: "/placeholder.svg?height=400&width=400",
  },
];

const brewingGuides = [
  {
    id: 1,
    title: "French Press",
    description:
      "Master the art of French Press brewing for a rich, full-bodied cup.",
    image: "/placeholder.svg?height=225&width=400",
  },
  {
    id: 2,
    title: "Pour Over",
    description: "Learn the precision technique for a clean, flavorful brew.",
    image: "/placeholder.svg?height=225&width=400",
  },
  {
    id: 3,
    title: "Espresso",
    description:
      "Perfect your espresso shot for the ultimate coffee experience.",
    image: "/placeholder.svg?height=225&width=400",
  },
  {
    id: 4,
    title: "Cold Brew",
    description: "Create smooth, low-acid coffee perfect for hot summer days.",
    image: "/placeholder.svg?height=225&width=400",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, NY",
    rating: 5,
    text: "The Ethiopian Yirgacheffe is absolutely divine! The fruity notes really shine through. I've been a subscriber for over a year now and the quality is consistently excellent.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Seattle, WA",
    rating: 5,
    text: "As a coffee enthusiast, I'm extremely picky about my beans. Brew Haven's attention to freshness and roasting is unmatched. Their subscription service is a game-changer.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Austin, TX",
    rating: 4,
    text: "The brewing guides helped me improve my coffee game significantly. The Colombian Supremo has become my go-to morning brew. Fast shipping and beautiful packaging too!",
    avatar: "/placeholder.svg?height=40&width=40",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full ">
      {" "}
      {/* navbar section */}
      <Navbar />
      <main className=" ">
        <section className="relative px-6 sm:px-10 md:px-20">
          <div className="absolute inset-0 z-0">
            <Image
              src={bill}
              alt="Coffee beans background"
              fill
              className="object-cover brightness-50"
              priority
            />
          </div>
          <div className=" relative z-10 py-24 md:py-32 lg:py-40 ">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Discover the Perfect{" "}
                <span className="text-amber-400">Coffee</span> Experience
              </h1>
              <p className="mt-6 text-lg text-gray-200">
                Ethically sourced, expertly roasted, and delivered fresh to your
                door. Experience coffee the way it was meant to be.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                  Shop Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white/10"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
        <CoffeeProductsSlider />
        <Review />
      </main>
      <Footer />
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
    image: bill,
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    roastLevel: "Dark",
    price: 15.99,
    rating: 4.7,
    description: "Full-bodied with earthy, herbal notes and low acidity.",
    image: "/placeholder.svg?height=200&width=200",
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
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 5,
    name: "Costa Rican Tarrazu",
    origin: "Costa Rica",
    roastLevel: "Medium-Light",
    price: 18.99,
    rating: 4.7,
    description:
      "Bright with crisp acidity, notes of honey, citrus, and a clean finish.",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 6,
    name: "Kenya AA",
    origin: "Kenya",
    roastLevel: "Medium",
    price: 19.99,
    rating: 4.8,
    description:
      "Bold and vibrant with wine-like acidity and notes of blackcurrant and tomato.",
    image: "/placeholder.svg?height=200&width=200",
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
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl text-[#5c3d2e]">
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
                  <div className="p-3 pt-0">
                    <Button className="w-full bg-amber-600 hover:bg-amber-700 text-sm cursor-pointer">
                      Add to Cart
                    </Button>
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
