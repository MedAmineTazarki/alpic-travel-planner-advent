import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Heart, Snowflake } from "lucide-react";

interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  totalPrice: number;
  currency: string;
  imageUrl: string;
  dates: string;
}

interface AccommodationResultsProps {
  properties: Property[];
}

export default function AccommodationResults({ properties = [] }: AccommodationResultsProps) {
  if (!properties || properties.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No properties found for your search.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Places to Stay</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {properties.map((property) => (
          <Card key={property.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-0 shadow-sm bg-card">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={property.imageUrl}
                alt={property.title}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 text-white hover:bg-black/20 hover:text-white rounded-full"
              >
                <Heart className="w-5 h-5" />
              </Button>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold">
                {property.type}
              </div>
              {property.location === "North Pole" && (
                <div className="absolute bottom-3 right-3 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 animate-bounce">
                  <Snowflake className="w-3 h-3" />
                  Santa's Choice
                </div>
              )}
            </div>
            
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold line-clamp-1 text-lg">{property.title}</h3>
                  <div className="flex items-center text-muted-foreground text-sm mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {property.location}
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-primary/5 px-2 py-1 rounded">
                  <Star className="w-3 h-3 fill-primary text-primary" />
                  <span className="text-sm font-medium">{property.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs">{property.dates}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-bold text-lg">
                      {property.pricePerNight === 0 ? "FREE" : `${property.currency}${property.pricePerNight}`}
                    </span>
                    <span className="text-muted-foreground text-sm">/ night</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-muted-foreground text-xs underline decoration-dotted">
                    Total {property.totalPrice === 0 ? "Good Deeds" : `${property.currency}${property.totalPrice}`}
                  </span>
                  <Button size="sm" className="mt-2 h-8">
                    Reserve
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
