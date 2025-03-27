import { Coffee, ShoppingBag } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSectionHeight =
        document.querySelector("section.relative")?.offsetHeight || 0;
      setIsScrolled(window.scrollY > heroSectionHeight * 0.6);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-40 transition-colors duration-500 text-white px-6 sm:px-10 md:px-20 ${
        isScrolled ? " bg-[rgba(22,22,23,0.5)]" : "bg-transparent"
      }`}
    >
      {" "}
      <div className=" flex h-20 items-center justify-between">
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Home
          </Link>
          <Link
            href="#shop"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Menu
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            About
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Coffee className="h-6 w-6 text-green-700" />
          <span className="text-xl font-bold">PerkyBeans</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Chef
          </Link>
          <Link
            href="#"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Blog
          </Link>
          <Link
            href="#"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
