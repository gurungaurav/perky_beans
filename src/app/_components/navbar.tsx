"use client";
import { Coffee, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogTitle } from "@radix-ui/react-dialog";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSectionHeight =
        document.querySelector("section.relative")?.offsetHeight || 0;
      setIsScrolled(window.scrollY > heroSectionHeight * 0.6);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryLinks = [
    { href: "/", label: "Home" },
    { href: "/menu/coffee", label: "Menu" },
    { href: "/about-us", label: "About " },
  ];

  const secondaryLinks = [
    { href: "/gallery", label: "Gallery " },
    { href: "/blogs", label: "Blog" },
    { href: "/contact-us", label: "Contact" },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-40 transition-colors duration-500 text-white px-6 sm:px-10 md:px-20 ${
        isScrolled ? " bg-[rgba(22,22,23,0.5)]" : "bg-transparent"
      }`}
    >
      <div className="flex h-20 items-center justify-between">
        <div className="hidden md:flex">
          <NavLinks links={primaryLinks} />
        </div>
        <div className="flex items-center gap-2">
          <Coffee className="h-6 w-6 text-green-700" />
          <span className="text-xl font-bold">PerkyBeans</span>
        </div>
        <div className="hidden md:flex">
          <NavLinks links={secondaryLinks} />
        </div>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger className="md:hidden">
            {/* <Button variant="ghost" size="icon"> */}
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
            {/* </Button> */}
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <DialogTitle className="sr-only">Navigation Menu</DialogTitle>

            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between border-b py-4 pl-4">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="bg-green-100 p-1 rounded-full">
                    <Coffee className="h-6 w-6 text-green-700" />
                  </div>
                  <span className=" text-xl font-bold">Perky Beans</span>
                </Link>
                {/* <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-6 w-6" />
                  <span className="sr-only">Close menu</span>
                </Button> */}
              </div>
              <nav className="flex flex-col gap-4 py-6 pl-4">
                <Link
                  href="/"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/menu"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  Menu
                </Link>
                <Link
                  href="/gallery"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  Gallery
                </Link>
                <Link
                  href="/blog"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  Blog
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-medium transition-colors hover:text-green-700 pl-2 border-l-2 border-transparent hover:border-green-500"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

interface NavLinksProps {
  links: { href: string; label: string }[];
}

function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname(); // Get the current route

  return (
    <nav className="flex items-center gap-6 relative">
      {links.map((link, index) => (
        <Link
          key={index}
          href={link.href}
          className={`font-medium transition-colors relative group ${
            pathname === link.href ? "text-green-700" : "hover:text-green-700"
          }`}
        >
          {link.label}
          <span
            className={`absolute -bottom-1 left-0 h-0.5 bg-green-700 transition-all duration-300 ${
              pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
            }`}
          ></span>
        </Link>
      ))}
    </nav>
  );
}
