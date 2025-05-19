import React from "react";
import Link from "next/link";
import { Coffee, CupSoda, Salad, Utensils } from "lucide-react";

const categories = [
  {
    id: "coffee",
    name: "Coffee",
    icon: <Coffee className="h-6 w-6 text-green-700" />,
    href: "/menu/coffee",
  },
  {
    id: "drinks",
    name: "Drinks",
    icon: <CupSoda className="h-6 w-6 text-green-700" />,
    href: "/menu/drinks",
  },
  {
    id: "salads",
    name: "Salads",
    icon: <Salad className="h-6 w-6 text-green-700" />,
    href: "/menu/salads",
  },
  {
    id: "mains",
    name: "Mains",
    icon: <Utensils className="h-6 w-6 text-green-700" />,
    href: "/menu/mains",
  },
];

export default function MenuHover() {
  const [show, setShow] = React.useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button className="px-4 py-2 rounded-md bg-green-700 text-white font-semibold hover:bg-green-800 transition">
        Menu
      </button>
      {show && (
        <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 z-50 animate-in fade-in-50">
          <ul className="py-2">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={cat.href}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition rounded-lg"
                >
                  {cat.icon}
                  <span className="font-medium text-gray-800">{cat.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
