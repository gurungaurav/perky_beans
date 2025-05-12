import path from "path";
import fs from "fs";

export type GalleryData = {
  gallery: {
    id: string;
    title: string;
    description: string;
    images: {
      src: string;
      alt: string;
      caption: string;
    }[];
  }[];
};

export async function getGalleryData() {
  const filePath = path.join(process.cwd(), "docs", "gallery.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const galleryData: GalleryData = JSON.parse(fileContents);

  return galleryData;
}
