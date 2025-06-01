import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, Map, Clock } from "lucide-react";
import perky from "../../../public/assets/PERKY_BEANS_LOGO.png";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-green-950 text-[#f0f7e8] relative overflow-hidden border-t border-[#2d4a2d]">
      {/* Organic texture background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBvcGFjaXR5PSIwLjEiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgxMzUpIj48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHg9IjAiIHk9IjAiIGZpbGw9IiNmZmYiLz48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHg9IjAiIHk9IjAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Café Branding */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src={perky}
                alt="Perky Beans Logo"
                width={80}
                height={80}
                placeholder="blur"
                blurDataURL={perky.blurDataURL}
              />
              <span className="text-2xl  font-bold text-[#e8c887] tracking-wide">
                Perky Beans
              </span>
            </Link>
            <p className="text-[#d1e0d1] leading-relaxed font-light">
              Since 2008, Perky Beans has been Lakeside’s cozy café for fresh
              coffee, homemade food, and friendly service—loved by locals and
              travelers alike.
            </p>
            <div className="flex gap-3">
              <Link
                href="https://www.instagram.com/perkybeanscafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3a5a3a] p-2 rounded-lg hover:bg-[#4d6e4d] transition-colors shadow-md"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-[#e8c887]" />
              </Link>
              <Link
                href="https://www.facebook.com/perkybeanspokhara"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3a5a3a] p-2 rounded-lg hover:bg-[#4d6e4d] transition-colors shadow-md"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-[#e8c887]" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className=" font-medium text-xl mb-6 pb-2 border-b border-[#3a5a3a] text-[#e8c887]">
              Explore
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3  transition-opacity"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3  transition-opacity"></span>
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3  transition-opacity"></span>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3  transition-opacity"></span>
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-[#d1e0d1] hover:text-[#e8c887] transition-colors flex items-center group"
                >
                  <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Favorites */}
          <div>
            <h3 className=" font-medium text-xl mb-6 pb-2 border-b border-[#3a5a3a] text-[#e8c887]">
              Customer Favorites
            </h3>
            <ul className="space-y-3 text-[#d1e0d1]">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Chapatti Wrap</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Blended Chocolate Latte</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Puri Tarkari</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Iced Lemonade</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Espresso</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-[#e8c887] rounded-full mr-3 transition-opacity"></span>
                <span>Protein Peanut Butter</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className=" font-medium text-xl mb-6 pb-2 border-b border-[#3a5a3a] text-[#e8c887]">
              Find Us
            </h3>
            <address className="not-italic space-y-4 text-[#d1e0d1]">
              <p className="flex items-start">
                <Map className="flex-shrink-0 w-5 h-5 mt-0.5 mr-3 text-[#e8c887]" />
                <span className="font-light">
                  Hallan Chowk, Center Point Lakeside,
                  <br />
                  Pokhara 33411 Nepal
                </span>
              </p>
              <p className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#e8c887]" />
                <span>+977 9804170252</span>
              </p>
              <p className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#e8c887]" />
                <span>perkybeanspokhara@gmail.com</span>
              </p>
              <p className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-[#e8c887]" />
                <span>Open daily: 7:30 AM - 8:30 PM</span>
              </p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#3a5a3a] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#a3b8a3] text-sm font-light">
            &copy; {new Date().getFullYear()} Perky Beans Café. All rights
            reserved.
          </p>
          {/* <div className="mt-4 md:mt-0 flex gap-4">
            <Link
              href="/privacy"
              className="text-[#a3b8a3] hover:text-[#e8c887] text-sm font-light transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[#a3b8a3] hover:text-[#e8c887] text-sm font-light transition-colors"
            >
              Terms of Service
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
