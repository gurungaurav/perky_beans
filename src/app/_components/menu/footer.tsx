"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import FooterSection from "@/components/footerSection";
import { toast } from "sonner";

const menuPdf = "/pdf/PerkyBeans-Menu-2025.pdf";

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
            const link = document.createElement("a");
            link.href = menuPdf;
            link.download = "PerkyBeans-Menu-2025.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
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
