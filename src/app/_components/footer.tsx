"use client";
import Link from "next/link";
import { Coffee, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-green-950 text-green-100 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20px 20px, rgba(255,255,255,0.15) 2px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 pt-16 pb-10  relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
                <Coffee className="h-6 w-6" />
              </div>
              <span className=" text-xl font-bold">Perky Beans</span>
            </Link>
            <p className="text-sage-200 leading-relaxed">
              A cozy café serving specialty coffee and homemade treats in a
              rustic-chic atmosphere since 2015.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.instagram.com/perkybeanspokhara/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://www.facebook.com/perkybeanspokhara"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              {/* <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link> */}
            </div>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 border-b border-sage-700 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sage-200 hover:text-white transition-colors inline-flex items-center"
                >
                  <span className="mr-2 text-xs">→</span> Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-sage-200 hover:text-white transition-colors inline-flex items-center"
                >
                  <span className="mr-2 text-xs">→</span> Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-sage-200 hover:text-white transition-colors inline-flex items-center"
                >
                  <span className="mr-2 text-xs">→</span> Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sage-200 hover:text-white transition-colors inline-flex items-center"
                >
                  <span className="mr-2 text-xs">→</span> Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sage-200 hover:text-white transition-colors inline-flex items-center"
                >
                  <span className="mr-2 text-xs">→</span> Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 border-b border-sage-700 pb-2">
              Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center">
                <span className="text-sage-200">Monday - Friday</span>
                <span className="bg-sage-700/50 px-3 py-1 rounded-full text-sm">
                  7AM - 8PM
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-sage-200">Saturday</span>
                <span className="bg-sage-700/50 px-3 py-1 rounded-full text-sm">
                  8AM - 6PM
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-sage-200">Sunday</span>
                <span className="bg-sage-700/50 px-3 py-1 rounded-full text-sm">
                  8AM - 6PM
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-lg mb-6 border-b border-sage-700 pb-2">
              Contact
            </h3>
            <address className="not-italic space-y-3 text-sage-200">
              <p className="flex items-start">
                <span className="inline-block w-5 mr-2 text-sage-300">↳</span>
                <span>
                  Hallan Chowk, Center Point Lakeside, Near Std Chartered Bank,
                  Pokhara 33411 Nepal
                </span>
              </p>
              <p className="flex items-center">
                <span className="inline-block w-5 mr-2 text-sage-300">✆</span>
                <span>9745995692</span>
              </p>
              <p className="flex items-center">
                <span className="inline-block w-5 mr-2 text-sage-300">✉</span>
                <span>hello@perkybeans.com</span>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-sage-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sage-300">
            &copy; 2008 Perky Beans Café. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="text-sage-300 hover:text-white transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sage-300 hover:text-white transition-colors text-sm"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative wave */}
      <div
        className="absolute top-0 left-0 w-full h-6 bg-green-900 opacity-20"
        style={{
          clipPath:
            "polygon(0% 0%, 5% 60%, 10% 0%, 15% 60%, 20% 0%, 25% 60%, 30% 0%, 35% 60%, 40% 0%, 45% 60%, 50% 0%, 55% 60%, 60% 0%, 65% 60%, 70% 0%, 75% 60%, 80% 0%, 85% 60%, 90% 0%, 95% 60%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      ></div>
    </footer>
  );
}
