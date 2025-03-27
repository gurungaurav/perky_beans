import React, { useState } from 'react';

export default function Review() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      time: "1 week ago",
      rating: "★★★★★",
      content: "The best flat white in town! Perky Beans has become my daily stop. The baristas remember my name and my usual order - such a personal touch!",
      verified: true
    },
    {
      id: 2,
      name: "Michael Chen",
      time: "2 weeks ago",
      rating: "★★★★★",
      content: "Their avocado toast with poached eggs is perfection. The coffee is always brewed at the right temperature. Love the cozy atmosphere too!",
      verified: true
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      time: "3 weeks ago",
      rating: "★★★★☆",
      content: "The caramel latte is divine, though sometimes there's a bit of a wait during peak hours. Worth it though - their pastries are freshly baked daily!",
      verified: false
    },
    {
      id: 4,
      name: "David Wilson",
      time: "1 month ago",
      rating: "★★★★★",
      content: "Found my new work-from-home spot! Great WiFi, plenty of outlets, and the most comfortable seating. The cinnamon rolls are to die for!",
      verified: true
    },
    {
      id: 5,
      name: "Priya Patel",
      time: "1 month ago",
      rating: "★★★★★",
      content: "As a tea drinker, I appreciate their extensive tea selection. The chai latte with oat milk is my favorite. Staff are always so friendly!",
      verified: true
    },
    {
      id: 6,
      name: "James Thompson",
      time: "2 months ago",
      rating: "★★★★★",
      content: "The cold brew here is incredible - smooth with just the right amount of kick. Perfect for hot summer days. Love the outdoor seating area!",
      verified: true
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const reviewsPerPage = 4;

  const totalSlides = Math.ceil(reviews.length / reviewsPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const visibleReviews = reviews.slice(
    currentSlide * reviewsPerPage,
    (currentSlide + 1) * reviewsPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white">
      <h1 className="text-3xl font-bold text-center mb-2 text-black">What Our Customers Say</h1>
      
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-1 text-black">Excellent on Google</h2>
        <div className="flex justify-center items-center gap-2">
          <span className="text-yellow-400 text-2xl">★★★★★</span>
          <span className="text-black">4.9 out of 5 based on {reviews.length} reviews</span>
        </div>
      </div>

      <div className="relative">
        <button 
          onClick={prevSlide}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 -ml-4 hover:bg-amber-50 transition-colors border border-amber-200"
          aria-label="Previous reviews"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-8">
          {visibleReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full flex flex-col border border-amber-100">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center">
                  <h3 className="font-medium text-black">{review.name}</h3>
                  {review.verified && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-gray-500 text-sm">{review.time}</span>
              </div>
              <div className="text-yellow-400 mb-3">{review.rating}</div>
              <p className="text-gray-800 mb-4 flex-grow">"{review.content}"</p>
              <button className="text-gray-800 text-sm font-medium self-start flex items-center">
                Read full review
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <button 
          onClick={nextSlide}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 -mr-4 hover:bg-amber-50 transition-colors border border-amber-200"
          aria-label="Next reviews"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${currentSlide === index ? 'bg-amber-700' : 'bg-amber-200'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="text-center mt-8 pt-6 border-t border-amber-100">
        <button className="text-gray-800 text-white font-medium py-2 px-6 rounded-lg transition-colors flex items-center justify-center mx-auto">
          Leave us a review
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </button>
      </div>
    </div>
  );
}