import fs from "fs";
import path from "path";

export type MenuData = {
  categories: {
    id: string;
    name: string;
    icon: string;
    image: string;
    description: string;
    tagline: string;
    sections: {
      name: string;
      items: {
        name: string;
        price: number | null;
        potPrice?: number;
        description: string;
        featured?: boolean;
      }[];
      note: string;
      featured?: boolean;
    }[];
  }[];
};

export async function getMenuData(): Promise<MenuData> {
  // Read the menu data from the JSON file
  const filePath = path.join(process.cwd(), "docs", "menu.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const menuData: MenuData = JSON.parse(fileContents);
  //   console.log("Menu data loaded:", menuData);

  return menuData;
}
