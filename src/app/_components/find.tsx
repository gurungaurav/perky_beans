"use client";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";
import { openGoogleMaps } from "@/lib/utils";

export default function Find() {
  return (
    <FooterSection
      title="Thank You for Visiting Us!"
      description="We appreciate your interest in Perky Beans Cafe Pokhara. If you have any questions or need assistance, please don't hesitate to reach out."
    >
      <Button onClick={openGoogleMaps} className="px-8 py-6 text-base">
        Find Our Location
      </Button>
    </FooterSection>
  );
}
