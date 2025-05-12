import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Coffee,
  Utensils,
  Salad,
  Soup,
  Sandwich,
  Banana,
  Egg,
  CupSoda,
} from "lucide-react";
import { getMenuData } from "@/actions/menu-actions";
import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../public/assets/1.jpg";
import Image from "next/image";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";

// Helper function to get the icon component based on the icon name
const getIconComponent = (iconName: string) => {
  const icons: Record<string, React.ReactNode> = {
    Coffee: <Coffee className="h-5 w-5" />,
    Utensils: <Utensils className="h-5 w-5" />,
    Salad: <Salad className="h-5 w-5" />,
    Soup: <Soup className="h-5 w-5" />,
    Sandwich: <Sandwich className="h-5 w-5" />,
    CupSoda: <CupSoda className="h-5 w-5" />,
    Banana: <Banana className="h-5 w-5" />,
    Egg: <Egg className="h-5 w-5" />,
  };

  return icons[iconName] || <Coffee className="h-5 w-5" />;
};

export default async function MenuPage() {
  // Fetch menu data from server action
  const { categories } = await getMenuData();

  // Get the first category as default
  const defaultCategory = categories.length > 0 ? categories[0].id : "coffee";

  return (
    <main className="flex flex-col min-h-screen ">
      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Our Menu"
        description="Organic Nepali coffee with a distinct Arabica flavor, roasted to medium"
      />

      {/* Menu Navigation */}
      <div className=" bg-white  py-16 relative ">
        <div className="container mx-auto px-4 ">
          <Tabs defaultValue={defaultCategory} className="w-full ">
            <TabsList className="grid grid-cols-4 md:grid-cols-8 w-full h-auto gap-2 bg-green-100 p-1 rounded-lg sticky top-[85px] z-30 shadow border ">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex flex-col items-center gap-1 py-2 rounded-md"
                >
                  {getIconComponent(category.icon)}
                  <span className="text-xs md:text-base">{category.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Menu Content */}
            {categories.map((category) => (
              <TabsContent
                key={category.id}
                value={category.id}
                className="mt-4 "
              >
                <div className="space-y-4">
                  <Image
                    alt="hero image"
                    className=" w-full h-[15rem] md:h-[20rem] object-cover rounded-xl"
                    src={category.image}
                    width={1000}
                    height={100}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                    {/* Split sections into two columns */}
                    {category.sections.map((section, sectionIndex) => (
                      <div className="relative " key={sectionIndex}>
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-8 last:mb-0 border h-full">
                          <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                              <h2 className="text-2xl  font-bold text-green-800">
                                {section.name}
                              </h2>
                            </div>

                            <div className="space-y-3">
                              {section.items.map((item, itemIndex) => (
                                <div
                                  key={`${category.id}-${sectionIndex}-${itemIndex}`}
                                  className={`flex justify-between items-center py-2 ${
                                    itemIndex < section.items.length - 1
                                      ? "border-b border-dashed border-gray-200"
                                      : ""
                                  }`}
                                >
                                  <div>
                                    <span className="font-medium">
                                      {item.name}
                                    </span>

                                    {item.description && (
                                      <p className="text-gray-600 text-sm mt-1">
                                        {item.description}
                                      </p>
                                    )}
                                  </div>
                                  <div className="flex flex-col items-end">
                                    {item.price !== null && (
                                      <span className="font-bold text-green-700">
                                        Npr {item.price}
                                      </span>
                                    )}
                                    {item.potPrice && (
                                      <span className="text-sm text-gray-500">
                                        Pot: Npr {item.potPrice}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>

      <FooterSection
        title="Take Our Menu With You"
        description=" Download our menu to your device or share it with friends and
            family."
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className=" px-8 py-6 text-base bg-white text-green-800 hover:bg-green-100">
            Download PDF Menu
          </Button>

          <Button className=" px-8 py-6 text-base">Share Menu</Button>
        </div>
      </FooterSection>
    </main>
  );
}
