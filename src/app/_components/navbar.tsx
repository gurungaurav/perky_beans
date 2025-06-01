"use client";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogTitle } from "@radix-ui/react-dialog";
import perkyBeansLogo from "../../../public/assets/PERKY_BEANS_LOGO.png";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector(
        "section.relative"
      ) as HTMLElement | null;
      const heroSectionHeight = heroSection?.offsetHeight || 0;
      setIsScrolled(window.scrollY > heroSectionHeight * 0.6);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about-us", label: "About " },
  ];

  const secondaryLinks = [
    { href: "/gallery", label: "Gallery " },
    { href: "/blogs", label: "Blog" },
    { href: "/contact-us", label: "Contact" },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-40 transition-colors duration-500 text-white px-6 sm:px-10 md:px-20  py-2 ${
        isScrolled ? " bg-[rgba(22,22,23,0.5)]" : "bg-transparent"
      }`}
    >
      <div className="flex h-20 items-center justify-between">
        <div className="hidden md:flex">
          <NavLinks links={primaryLinks} />
        </div>
        <Link href={"/"}>
          <Image
            src={perkyBeansLogo}
            alt="Perky Beans Logo"
            width={100}
            height={100}
            className="rounded-full w-20 h-20 md:w-24 md:h-24 object-cover "
          />
          {/* <Coffee className="h-6 w-6 text-green-700" />
            <span className="text-xl font-bold">PerkyBeans</span> */}
        </Link>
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
          <SheetContent side="top" className="md:hidden p-0">
            <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-6 py-4 border-b border-green-100">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Image
                    src={perkyBeansLogo}
                    alt="Perky Beans Logo"
                    width={70}
                    height={70}
                    className="rounded-full"
                  />
                  <span className="text-xl font-bold text-green-800">
                    Perky Beans
                  </span>
                </Link>
                {/* Close button can be added here if desired */}
              </div>
              <nav className="flex flex-col gap-1 ">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about-us", label: "About" },
                  { href: "/menu", label: "Menu" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/blogs", label: "Blog" },
                  { href: "/contact-us", label: "Contact" },
                ].map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href === "/blogs" && pathname.startsWith("/blogs"));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center px-6 py-3 text-lg font-medium transition-colors border-l-4 ${
                        isActive
                          ? "bg-green-50 border-green-700 text-green-800 "
                          : "border-transparent text-gray-700 hover:bg-green-100 hover:text-green-800"
                      }`}
                    >
                      {link.label}
                      {/* {isActive && (
                        <span className="ml-2 inline-block w-2 h-2 bg-green-700 rounded-full"></span>
                      )} */}
                    </Link>
                  );
                })}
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
    <nav className="flex items-center gap-10 relative">
      {links.map((link, index) => (
        <Link
          key={index}
          href={link.href}
          className={`font-medium transition-colors relative group text-lg ${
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
