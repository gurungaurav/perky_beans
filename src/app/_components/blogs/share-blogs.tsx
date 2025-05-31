"use client";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import React, { useCallback } from "react";
import { toast } from "sonner";

export default function ShareBlogs({
  post,
}: {
  post: { title: string; blogDescription: string };
}) {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "";
  const shareUrl = `https://www.perkybeanscafe.com${pathname}`;

  const handleShare = useCallback(() => {
    if (navigator.share) {
      navigator
        .share({
          title: post.title,
          text: post.blogDescription,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard!");
    }
  }, [post.title, post.blogDescription, shareUrl]);

  return (
    <Button
      variant="outline"
      size="sm"
      className="text-gray-700 border-gray-200 cursor-pointer"
      aria-label="Share this article"
      onClick={handleShare}
    >
      <Share2 className="h-4 w-4 mr-2" /> Share
    </Button>
  );
}
