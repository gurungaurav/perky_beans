"use client";
import React, { useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const ref = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = content.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0
    );
    setActiveCard(closestBreakpointIndex);
  });

  return (
    <div
      className="relative flex  flex-col items-center justify-start py-16"
      ref={ref}
    >
      <div className="mx-auto grid max-w-8xl grid-cols-1 gap-10 px-4 lg:grid-cols-2">
        <div className="space-y-16 py-10">
          {content.map((item, index) => (
            <motion.div
              key={item.title + index}
              className="max-w-xl"
              initial={{ opacity: 0 }}
              animate={{
                opacity: activeCard === index ? 1 : 0.3,
                y: activeCard === index ? 0 : 20,
              }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold ">{item.title}</h2>
              <p className="mt-6 text-lg">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative hidden lg:block">
          <div
            className={cn(
              "sticky top-28 h-72 w-full overflow-hidden rounded-lg shadow-lg",
              contentClassName
            )}
          >
            {content[activeCard].content ?? null}
          </div>
        </div>
      </div>
    </div>
  );
};
