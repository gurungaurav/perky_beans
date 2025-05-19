import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    time: "1 week ago",
    rating: 4.5,
    content:
      "The best flat white in town! Perky Beans has become my daily stop. The baristas remember my name and my usual order - such a personal touch!",
    verified: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    time: "2 weeks ago",
    rating: 2.5,
    content:
      "Their avocado toast with poached eggs is perfection. The coffee is always brewed at the right temperature. Love the cozy atmosphere too!",
    verified: true,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    time: "3 weeks ago",
    rating: 3,
    content:
      "The caramel latte is divine, though sometimes there's a bit of a wait during peak hours. Worth it though - their pastries are freshly baked daily!",
    verified: false,
  },
  {
    id: 4,
    name: "David Wilson",
    time: "1 month ago",
    rating: 4,
    content:
      "Found my new work-from-home spot! Great WiFi, plenty of outlets, and the most comfortable seating. The cinnamon rolls are to die for!",
    verified: true,
  },
  {
    id: 5,
    name: "Priya Patel",
    time: "1 month ago",
    rating: 2,
    content:
      "As a tea drinker, I appreciate their extensive tea selection. The chai latte with oat milk is my favorite. Staff are always so friendly!",
    verified: true,
  },
  {
    id: 6,
    name: "James Thompson",
    time: "2 months ago",
    rating: 5,
    content:
      "The cold brew here is incredible - smooth with just the right amount of kick. Perfect for hot summer days. Love the outdoor seating area!",
    verified: true,
  },
];

export default function Testimonials() {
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
    <section className="py-16 bg-green-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-green-300 opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-green-300 opacity-20 translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10 space-y-12 md:space-y-16">
        <div className="max-w-xl mx-auto text-center ">
          <span className="inline-block px-3 py-1 bg-sage-200 text-sage-800 rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl  font-bold text-sage-900 mb-6">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-700">
            Don't just take our word for it. Here's what our coffee-loving
            community has to say about their Perky Beans experience.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="flex space-x-4">
            {reviews.map((review) => (
              <CarouselItem
                key={review.id}
                className="md:basis-1/3 lg:basis-1/4"
              >
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full flex flex-col border border-[#e6ddd6]">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center">
                      <h3 className="font-medium text-[#3c2a21]">
                        {review.name}
                      </h3>
                      {review.verified && (
                        <Badge className="ml-2 bg-green-800 text-white">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <span className="text-gray-500 text-sm">{review.time}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    {renderRating(review.rating)}
                    <span className="text-xs text-muted-foreground ml-1">
                      ({review.rating})
                    </span>
                  </div>{" "}
                  <p className="text-gray-800 mb-4 flex-grow">
                    "{review.content}"
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="cursor-pointer " />
          <CarouselNext className="cursor-pointer " />
        </Carousel>

        <div className=" text-center">
          <Button className="  px-8 py-6 text-base">
            <Link href="/menu" className="flex  items-center  ">
              Read more reviews on Google
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "The best coffee in town, hands down! I love the cozy atmosphere and friendly staff. Their cappuccino is absolutely perfect - velvety, rich, and just the right temperature.",
    name: "Sarah Johnson",
    title: "Regular Customer",
    avatar: "/placeholder.svg?height=100&width=100&text=SJ",
  },
  {
    quote:
      "Perky Beans has become my go-to spot for remote work. Great WiFi, even better coffee, and those blueberry muffins are to die for! The staff remembers my order every time.",
    name: "Michael Chen",
    title: "Freelance Designer",
    avatar: "/placeholder.svg?height=100&width=100&text=MC",
  },
  {
    quote:
      "I've tried coffee shops all over the city, and Perky Beans consistently serves the most flavorful, well-crafted drinks. Their seasonal specials are always creative and delicious.",
    name: "Emma Rodriguez",
    title: "Coffee Enthusiast",
    avatar: "/placeholder.svg?height=100&width=100&text=ER",
  },
];
