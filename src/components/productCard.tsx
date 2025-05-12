import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface ProductCardProps {
  name: string;
  origin: string;
  roastLevel: string;
  price: number;
  description: string;
  image: string;
}

export default function ProductCard({
  name,
  origin,
  roastLevel,
  price,
  description,
  image,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden border rounded-md shadow-md bg-white">
      <div className="relative overflow-hidden bg-[#e6ddd6] h-52">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover w-full h-full"
        />
        <Badge className="absolute top-2 right-2 bg-[#5c3d2e] text-xs">
          {roastLevel}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-sm text-[#3c2a21] line-clamp-1">
          {name}
        </h3>
        <p className="text-xs text-muted-foreground">Origin: {origin}</p>
        <p className="text-xs text-muted-foreground mt-1 h-8 line-clamp-2">
          {description}
        </p>
        <p className="font-semibold text-sm text-[#3c2a21] mt-2">
          NPR {price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
