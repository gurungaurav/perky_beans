"use client";
import Image from "next/image";
import heroPic from "../../../../public/assets/hero.jpg";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
      <Image
        src={heroPic}
        alt="Perky Beans Café interior"
        fill
        className="object-cover"
        priority // Only for above-the-fold
        quality={80}
        sizes="100vw"
      />
      <section className="relative"></section>
      <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-start">
        <div className="max-w-2xl">
          {/* Animated Tagline */}
          <motion.span
            className="inline-block px-4 py-1 mb-6 text-sm font-medium bg-white/10 backdrop-blur-sm text-white rounded-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} // Reduced from 1s
          >
            Established 2008
          </motion.span>

          {/* Animated Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} // Reduced from 1s
          >
            Where Coffee <span className="text-sage-300">Meets</span> Community
          </motion.h1>

          {/* Animated Description */}
          <motion.p
            className="text-lg md:text-2xl text-white/90 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} // Reduced from 1s
          >
            A cozy retreat serving specialty coffee and homemade treats in the
            heart of the city.
          </motion.p>

          {/* Animated Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }} // Reduced from 1s
          >
            <Button
              asChild
              size="lg"
              className="text-white px-8 py-6 text-base"
            >
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white/10 px-8 py-6 text-base"
            >
              <Link href="/contact">Find Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/40 to-transparent z-5"></div>
    </div>
  );
}
