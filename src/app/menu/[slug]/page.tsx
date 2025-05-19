import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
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
import { getMenuCategoryById } from "@/actions/menu-actions";
import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../../public/assets/1.jpg";
import Image from "next/image";
import FooterSection from "@/components/footerSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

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

export default async function MenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { categories, category } = await getMenuCategoryById(
    (
      await params
    ).slug
  );

  // If category not found, you can show a not-found UI or redirect
  // if (!category) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-center">
  //         <h2 className="text-2xl font-bold mb-4">Menu Category Not Found</h2>
  //         <Link href="/menu/coffee" className="text-green-700 underline">
  //           Go to Coffee Menu
  //         </Link>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <main className="flex flex-col min-h-screen ">
      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Our Menu"
        description="Organic Nepali coffee with a distinct Arabica flavor, roasted to medium"
      />

      {/* Menu Navigation */}
      <div className="bg-white py-16 relative">
        <div className="container mx-auto px-4">
          <div className="w-full">
            <div className="grid grid-cols-4 md:grid-cols-8 w-full h-auto gap-2 bg-green-100 p-1 rounded-lg sticky top-[85px] z-30 shadow border">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/menu/${cat.id}`}
                  className={`flex flex-col items-center gap-1 py-2 rounded-md duration-300 transition-colors ${
                    cat.id === category?.id
                      ? "bg-white shadow font-semibold text-green-800"
                      : "hover:bg-green-200 text-gray-600"
                  }`}
                >
                  {getIconComponent(cat.icon)}
                  <span className="text-sm">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {!category && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
              <h2 className="text-2xl font-bold mb-4">
                Menu Category Not Found
              </h2>
              <p className="text-gray-600 mb-6">
                Sorry, the menu category you’re looking for doesn’t exist.
                <br />
                Please choose a category from the menu navigation above.
              </p>
            </div>
          )}

          {category && (
            <div className="mt-8 animate-in fade-in-50 duration-300">
              <div className="space-y-8">
                <div className="relative rounded-xl overflow-hidden shadow-md">
                  <Image
                    alt={`${category?.name} category image`}
                    className="w-full h-[18rem] md:h-[24rem] object-cover"
                    src={category?.image || "/placeholder.svg"}
                    width={1200}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 md:p-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {category?.name}
                    </h1>
                    <p className="text-white/90 max-w-2xl text-sm md:text-base">
                      {category?.description ||
                        `Discover our selection of ${category?.name.toLowerCase()} prepared with the finest ingredients and traditional Nepali techniques.`}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {category?.sections.map((section, sectionIndex) => (
                    <div
                      className="relative border-t-10 border-t-green-700"
                      key={sectionIndex}
                    >
                      <div className="bg-white rounded-b-xl shadow-md overflow-hidden border border-green-100 h-full transition-all hover:shadow-lg">
                        <div className="p-6 md:p-8">
                          <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-green-800 relative">
                              {section.name}
                              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-green-700 rounded-full"></span>
                            </h2>
                          </div>
                          <div className="space-y-5">
                            {section.items.map((item, itemIndex) => (
                              <div
                                key={`${category.id}-${sectionIndex}-${itemIndex}`}
                                className={`group flex justify-between items-start py-3 ${
                                  itemIndex < section.items.length - 1
                                    ? "border-b border-dashed border-gray-200"
                                    : ""
                                } hover:bg-green-50/50 -mx-4 px-4 rounded-lg transition-colors`}
                              >
                                <div className="flex-1 pr-4">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-green-900 group-hover:text-green-700 transition-colors">
                                      {item.name}
                                    </span>
                                  </div>
                                  {item.description && (
                                    <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                                      {item.description}
                                    </p>
                                  )}
                                </div>
                                <div className="flex flex-col items-end">
                                  {item.price !== null && (
                                    <span className="font-bold text-green-700 text-lg">
                                      Npr {item.price}
                                    </span>
                                  )}
                                  {item.potPrice && (
                                    <span className="text-sm text-gray-500 mt-1">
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
            </div>
          )}
        </div>
      </div>

      <FooterSection
        title="Take Our Menu With You"
        description="Download our menu to your device or share it with friends and family."
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="px-8 py-6 text-base bg-white text-green-800 hover:bg-green-100">
            Download PDF Menu
          </Button>
          <Button className="px-8 py-6 text-base">Share Menu</Button>
        </div>
      </FooterSection>
    </main>
  );
}
