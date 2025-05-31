"use client";
import { subscribeToNewsletter } from "@/actions/news-letter-actions";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { toast } from "sonner";

export default function NewsLetter() {
  const [email, setEmail] = useState<string>("");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    const response = await subscribeToNewsletter(email);

    if (response.success) {
      toast.success(response.message);
      setEmail("");
    } else {
      toast.error(response.message);
    }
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
