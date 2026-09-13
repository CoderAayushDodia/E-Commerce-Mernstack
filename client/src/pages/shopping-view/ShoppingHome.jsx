import React from "react";
import bannerOne from "../../assets/images.jpg";
import bannerTwo from "../../assets/images2.jpg";
import bannerThree from "../../assets/images3.jpg";
import { Button } from "@/components/ui/button";
import {
  BabyIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudLightning,
  ShirtIcon,
  TorusIcon,
  UmbrellaIcon,
  WatchIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

function ShoppingHome() {
  const slides = [bannerOne, bannerTwo, bannerThree];
  const categoriesWithIcon = [
    { id: "nike", label: "Nike", icon: ShirtIcon },
    { id: "adidas", label: "Adidas", icon: CloudLightning },
    { id: "puma", label: "Puma", icon: BabyIcon },
    { id: "levi", label: "Levi's", icon: WatchIcon },
    { id: "zara", label: "Zara", icon: UmbrellaIcon },
    { id: "h&m", label: "H&M", icon: TorusIcon },
  ];
  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full h-150 overflow-hidden">
        {slides.map((slide, idx) => (
          <img
            src={slide}
            key={idx}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000`}
          />
        ))}
        <Button
          variant="outline"
          size="icon"
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/80"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Button>
      </div>
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop by category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categoriesWithIcon.map((categoryItem) => (
              <Card key={categoryItem.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <categoryItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{categoryItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ShoppingHome;
