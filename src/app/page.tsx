"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/ui/navbar";
import {
  ChevronRight,
  Coffee,
  Facebook,
  Instagram,
  Star,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import bill from "@/assets/a.jpg";
import Review from "@/components/ui/review";
import AboutUs from "@/components/ui/about-us";
import Journey from '../components/ui/journey';
import Values from "@/components/ui/value";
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
    <div className="flex flex-col min-h-screen w-full ">      {/* navbar section */}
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
      </main>

      <Journey>
      </Journey>

      <Review>
      </Review>

      <AboutUs>
      </AboutUs>
      <footer className="bg-gray-900 text-gray-300 py-12 px-6 sm:px-10 md:px-20">
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Coffee className="h-6 w-6 text-amber-500" />
                <span className="text-xl font-bold text-white">
                  Perky Beans
                </span>
              </div>
              <p className="text-sm mb-4">
                Bringing exceptional coffee to people who appreciate quality and
                sustainability.
              </p>
              <div className="flex gap-4">
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Facebook className="h-5 w-5" />
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Subscriptions
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Coffee Beans
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Brewing Equipment
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Gift Cards
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Sustainability
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Shipping & Returns
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
            <p>
              &copy; {new Date().getFullYear()} Brew Haven. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
