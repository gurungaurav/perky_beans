import Link from "next/link";
import React from "react";
import {
  ChevronRight,
  Coffee,
  Facebook,
  Instagram,
  Star,
  Twitter,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 sm:px-10 md:px-20">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-6 w-6 text-amber-500" />
              <span className="text-xl font-bold text-white">Perky Beans</span>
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
  );
}
