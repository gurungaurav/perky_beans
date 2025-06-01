import { Star, StarHalf } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import google from "../../../../public/assets/google.png";
import tripadvisor from "../../../../public/assets/tripadvisor-icon.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const googleReviews = [
  {
    id: 1,
    name: "Katie Melville",
    rating: 5,
    content:
      "I had a great breakfast - the croissant with cheese was excellent, the cheese was especially tasty (actual cheese and not slices!!). Coffee was great and the upstairs seating makes for a pleasant atmosphere.",
  },
  {
    id: 2,
    name: "Akshay",
    rating: 5,
    content:
      "Honestly one of the best breakfast me and my friends had. Very quality service and food. Live plant decoration provides warm and soothing vibes. All the foods were great, recommended to everyone around and who visit pokhara lakeside",
  },
  {
    id: 3,
    name: "Diya G",
    rating: 5,
    content:
      "I’ve always loved their giant milkshakes but their food is also yummy. I totally recommend the cheesy chilly fries. We spent a nice peaceful afternoon here, great ambiance.",
  },
  {
    id: 4,
    name: "Laura Andrikis",
    rating: 5,
    content:
      "Can’t fault this place. Came twice for lunch and both times had a great feed. Their milkshakes are incredible, so tasty and huge. Service is quick and easy, wide variety of options. Best tomato soup I’ve had with garlic bread. Chicken burger was tasty and filling. Great upstairs alfresco seating area with views over the lake. Smoothie Bowles are huge and a must try, specifically the tropical mango one.",
  },
  {
    id: 5,
    name: "Kim Peterson",
    rating: 5,
    content:
      "I came here twice for breakfast during my stay at Pokhara. The first morning I had the protein peanut butter smoothie bowl and the iced americano and both were HUGE servings! Plus very yummy, was very happily full afterwards! The second day I had the soya milk porridge & a soy Capp, nice and comforting after a strenuous yoga class. Generous portions, affordable, friendly staff & a nice view of the street from upstairs. Dhanyavad! 🙏🏼",
  },
  {
    id: 6,
    name: `M "Moo" Davis`,
    rating: 5,
    content:
      "I wish people would update their old reviews. Perky Beans 🫘 great menu, service and nice space. The smoothie bowls are huge and full of fruit. And they take credit card, which is very convenient. Was here in 2019 and came back in 2025.",
  },
];

export const tripAdvisorReviews = [
  {
    id: 1,
    name: "taxipokhara",
    rating: 5,
    content:
      "If you are in Pokhara lakeside, here is best place to have breakfast or lunch. The coffee is amazing. Best coffee. Try it.",
  },
  {
    id: 2,
    name: "Denis G",
    rating: 5,
    content:
      "I was staying in Pokhara for 4 days and it was my second time to come to Perky Beans. Cozy place with amazing food and drinks. First time I tried vege wrap - it came two big delicious pieces so the second I took away cause didn't make it to est all. I choose to drink one of those healthy smooties made with cucumber, ginger...It cannot be described how delicious it was. And the coffee....You can hardly drink better coffee in Europe and it's made with Nepali beans. The price are very reasonable so I highly reccomend this lively coffee shop.",
  },
  {
    id: 3,
    name: "AussieInge",
    rating: 5,
    content:
      "Can’t best the shakes at that place - as the menu says: same recipe since 2008 - great to be back in Pokhara and enjoy this place that has stood the test of time. Kitkat Shake was delicious and sooooooo huge.",
  },
  {
    id: 4,
    name: "familyfromrutland",
    rating: 5,
    content:
      "Many visits to Perky Beans within our time in Pokhara Lakeside. Glorious breakfasts including the fruit salad and muesli, truly delicious Eggs done in numerous ways also scrummy Friends tell me the coffee is excellent, I stuck to tea (including various fruit varieties) which were good too. Check out the banana lassi too. Can't recommend enough!",
  },
  {
    id: 5,
    name: "Doug T",
    rating: 5,
    content: `Perky Beans had become a firm favourite place to go and have a smoothie, a shake or a coffee - they're all really good. The coffee is flavoursome and one gets a good mug of it - even if one orders a flat white! The smoothies and shakes are delicious and are served in large "tankard" glasses. The mango smoothie in particular was amazing, involving fresh mango, milk and mango ice cream - delicious. I've also had breakfast here and the fruit salad with curd and honey was great. The ambience (particularly upstairs at the central Lakeside site) is very pleasant as well.`,
  },
  {
    id: 6,
    name: "barcaranger",
    rating: 5,
    content:
      "If you like your beanz perky this could be the place for you. Service is fine just a shame the wifi wasn’t working. You et a decent mug of coffee for 190 NPRs which isn’t cheap but certainly a better cup of coffee than you get get from Himalaya Java.",
  },
];

export default function Testimonials() {
  const renderRating = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(
          <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
        );
      } else if (i < rating) {
        // Render a half star if available, otherwise use a regular star with half opacity
        stars.push(
          <StarHalf
            key={i}
            className="h-5 w-5 fill-yellow-500 text-yellow-500"
          />
        );
      } else {
        stars.push(<Star key={i} className="h-5 w-5 text-muted-foreground" />);
      }
    }
    return stars;
  };

  const renderCarousel = (reviews: typeof tripAdvisorReviews) => (
    <Carousel opts={{ align: "start", loop: true }} className="w-full mt-6">
      <CarouselContent>
        {reviews.map((review) => (
          <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 h-full border border-[#e6ddd6]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-medium text-[#3c2a21]">{review.name}</h3>
              </div>
              <div className="flex items-center space-x-1 mb-4">
                {renderRating(review.rating)}
              </div>
              <p className="text-gray-800 line-clamp-7">
                &quot;{review.content}&quot;
              </p>
              {/* {review.image && (
                <div className="mt-4 flex">
                  <Image
                    src={review.image}
                    alt={`${review.name} review image`}
                    width={180}
                    height={120}
                    className="rounded-lg object-cover max-h-40"
                  />
                </div>
              )} */}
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
  );

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <span className="inline-block px-3 py-1 bg-sage-200 text-sage-800 rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-sage-900 mb-6">
            What Our Customers Say
          </h2>
        </div>

        {/* Ratings Summary */}
        <div className="flex flex-wrap justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src={google} width={32} height={32} alt="Google" />
              <span className="text-xl font-semibold">4.3</span>
              <div className="flex">{renderRating(4.3)}</div>
            </div>
            <p className="text-gray-600">362 Google reviews</p>
            <Link
              href="https://search.google.com/local/writereview?placeid=ChIJ_5ibIR6VlTkRxBIbpu6jp64"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="mt-3 border-green-800 text-green-800 cursor-pointer"
              >
                Write Google Review
              </Button>
            </Link>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image
                src={tripadvisor}
                width={32}
                height={32}
                alt="TripAdvisor"
              />
              <span className="text-xl font-semibold">4.4</span>
              <div className="flex">{renderRating(4.4)}</div>
            </div>
            <p className="text-gray-600">198 TripAdvisor reviews</p>
            <Link
              href="https://www.tripadvisor.com/UserReviewEdit-g293891-d4006104-Perky_Beans_Cafe-Pokhara_Gandaki_Zone_Western_Region.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="mt-3 border-green-800 text-green-800 cursor-pointer"
              >
                Write TripAdvisor Review
              </Button>
            </Link>
          </div>
        </div>

        {/* Review Platform Tabs */}
        <Tabs defaultValue="google" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-xs mx-auto">
            <TabsTrigger value="google">
              <Image
                src={google}
                width={16}
                height={16}
                alt="Google"
                className="mr-2"
              />
              Google
            </TabsTrigger>
            <TabsTrigger value="tripadvisor">
              <Image
                src={tripadvisor}
                width={16}
                height={16}
                alt="TripAdvisor"
                className="mr-2"
              />
              TripAdvisor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="google">
            {renderCarousel(googleReviews)}
            <div className="text-center mt-16">
              <Link
                href="https://search.google.com/local/reviews?placeid=ChIJ_5ibIR6VlTkRxBIbpu6jp64"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="px-8 py-6 text-base">
                  Read all Google reviews
                  <Image
                    src={google}
                    width={18}
                    height={18}
                    alt="Google"
                    className="ml-2"
                  />
                </Button>
              </Link>
            </div>
          </TabsContent>
          <TabsContent value="tripadvisor">
            {renderCarousel(tripAdvisorReviews)}
            <div className="text-center mt-16">
              <Link
                href="https://www.tripadvisor.com/Restaurant_Review-g293891-d4006104-Reviews-Perky_Beans_Cafe-Pokhara_Gandaki_Zone_Western_Region.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="px-8 py-6 text-base ">
                  Read all TripAdvisor reviews
                  <Image
                    src={tripadvisor}
                    width={18}
                    height={18}
                    alt="TripAdvisor"
                    className="ml-2"
                  />
                </Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
