"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import menu1 from "../../../../public/assets/Perky Beans_Menu 2025=Single_A3 Size_page-0001.jpg";
import menu2 from "../../../../public/assets/Perky Beans_Menu 2025=Single_A3 Size_page-0002.jpg";
import FooterSection from "@/components/footerSection";
import { toast } from "sonner";

export default function MenuFooterSection() {
  return (
    <FooterSection
      title="Take Our Menu With You"
      description="Download our menu to your device or share it with friends and family."
    >
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          className="px-8 py-6 text-base bg-white text-green-800 hover:bg-green-100"
          onClick={() => {
            const downloadImage = (src: string, filename: string) => {
              const link = document.createElement("a");
              link.href = src;
              link.download = filename;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            };
            downloadImage(menu1.src, "PerkyBeans-Menu-1.jpg");
            downloadImage(menu2.src, "PerkyBeans-Menu-2.jpg");
          }}
        >
          Download Menu
        </Button>
        <Button
          className="px-8 py-6 text-base"
          onClick={async () => {
            const shareUrl = "https://www.perkybeanscafe.com/menu";
            if (navigator.share) {
              await navigator.share({
                title: "Perky Beans Cafe Menu",
                text: "Check out the menu at Perky Beans Cafe Pokhara!",
                url: shareUrl,
              });
            } else {
              await navigator.clipboard.writeText(shareUrl);
              toast.success("Menu link copied to clipboard!");
            }
          }}
        >
          Share Menu
        </Button>{" "}
      </div>
    </FooterSection>
  );
}
