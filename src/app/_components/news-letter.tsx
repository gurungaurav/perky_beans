"use client";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { toast } from "sonner";

export default function NewsLetter() {
  const [email, setEmail] = useState<string>("");
  const [lastSubmit, setLastSubmit] = useState<number>(0);
  const [submitCount, setSubmitCount] = useState<number>(0);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();

    if (submitCount >= 5 && now - lastSubmit < 60_000) {
      toast.error(
        "You have reached the limit. Please wait before subscribing again."
      );
      return;
    }

    if (!email) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (now - lastSubmit > 60_000) {
      setSubmitCount(1);
    } else {
      setSubmitCount(submitCount + 1);
    }
    setLastSubmit(now);
    setEmail("");
    toast.success("Thank you for subscribing!");
  };

  return (
    <form
      onSubmit={(e) => handleFormSubmit(e)}
      className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="px-4 py-3 rounded-md flex-1 text-black bg-white"
        required
      />
      <Button type="submit" className=" px-8 py-6 text-base">
        Subscribe
      </Button>
    </form>
  );
}
