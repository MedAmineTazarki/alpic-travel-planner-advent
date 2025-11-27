import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Clock, ArrowRight, Snowflake } from "lucide-react";

interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  origin: string;
  destination: string;
  duration: string;
  price: number;
  currency: string;
}

interface FlightResultsProps {
  flights: Flight[];
}

export default function FlightResults({ flights = [] }: FlightResultsProps) {
  if (!flights || flights.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No flights found for your search.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Available Flights</h2>
      {flights.map((flight) => (
        <Card key={flight.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Airline Info */}
              <div className="flex items-center gap-3 min-w-[120px]">
                <div className={`p-2 rounded-full ${flight.airline === "Reindeer Express" ? "bg-red-100" : "bg-primary/10"}`}>
                  {flight.airline === "Reindeer Express" ? (
                    <Snowflake className="w-5 h-5 text-red-600 animate-pulse" />
                  ) : (
                    <Plane className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div>
                  <p className="font-semibold">{flight.airline}</p>
                  <p className="text-xs text-muted-foreground">{flight.flightNumber}</p>
                </div>
              </div>

              {/* Flight Times */}
              <div className="flex-1 flex items-center justify-center gap-4 text-sm">
                <div className="text-right">
                  <p className="font-medium text-lg">{flight.departureTime}</p>
                  <p className="text-muted-foreground">{flight.origin}</p>
                </div>
                <div className="flex flex-col items-center px-2">
                  <p className="text-xs text-muted-foreground mb-1">{flight.duration}</p>
                  <div className="w-20 h-[2px] bg-border relative">
                    <div className="absolute -right-1 -top-1 w-2 h-2 border-t-2 border-r-2 border-border rotate-45" />
                  </div>
                </div>
                <div>
                  <p className="font-medium text-lg">{flight.arrivalTime}</p>
                  <p className="text-muted-foreground">{flight.destination}</p>
                </div>
              </div>

              {/* Price & Action */}
              <div className="flex flex-col items-end gap-2 min-w-[100px]">
                <p className="text-xl font-bold text-primary">
                  {flight.price === 0 ? "FREE" : `${flight.price} ${flight.currency}`}
                </p>
                <Button size="sm" className="w-full">
                  Select
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
