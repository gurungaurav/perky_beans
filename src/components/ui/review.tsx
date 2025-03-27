import React, { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";
import { Badge } from "./badge";
import { Star } from "lucide-react";

export default function Review() {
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
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white">
      <h1 className="text-3xl font-bold text-center mb-2 text-black">
        What Our Customers Say
      </h1>

      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-1 text-black">
          Excellent on Google
        </h2>
        <div className="flex justify-center items-center gap-2">
          <span className="text-yellow-400 text-2xl">★★★★★</span>
          <span className="text-black">
            4.9 out of 5 based on {reviews.length} reviews
          </span>
        </div>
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
            <CarouselItem key={review.id} className="md:basis-1/3 lg:basis-1/4">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full flex flex-col border border-[#e6ddd6]">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <h3 className="font-medium text-[#3c2a21]">
                      {review.name}
                    </h3>
                    {review.verified && (
                      <Badge className="ml-2 bg-blue-500 text-white">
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

      <div className="text-center mt-8 pt-6 border-t border-amber-100">
        <button className="text-gray-800 text-white font-medium py-2 px-6 rounded-lg transition-colors flex items-center justify-center mx-auto">
          Leave us a review
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 ml-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
