import { Coffee, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

export default function QuickInfo() {
  return (
    <section className=" py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            icon={<Coffee className="h-7 w-7 text-sage-700" />}
            title="Specialty Coffee"
            description="Ethically sourced, locally roasted"
          />
          <InfoCard
            icon={<Clock className="h-7 w-7 text-sage-700" />}
            title="Opening Hours"
            description="7AM - 9PM Daily"
          />
          <InfoCard
            icon={<MapPin className="h-7 w-7 text-sage-700" />}
            title="Location"
            description="Hallan Chowk, Center Point Lakeside, Near Std Chartered Bank, Pokhara 33411 Nepal"
          />
        </div>
      </div>
    </section>
  );
}

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function InfoCard({ icon, title, description }: InfoCardProps) {
  return (
    <Card className="bg-white p-0 border shadow-md overflow-hidden group hover:shadow-lg transition-all duration-300">
      <CardContent className="flex items-center gap-5 p-6">
        <div className="bg-green-50 p-4 rounded-full group-hover:bg-green-100 transition-colors duration-300">
          {icon}
        </div>
        <div>
          <h3 className="font-medium text-lg">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
