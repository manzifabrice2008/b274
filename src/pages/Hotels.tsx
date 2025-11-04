import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Wifi, Car, Utensils, Search, ArrowLeft } from "lucide-react";
import hotel1 from "@/assets/hotel-1.jpg";
import hotel2 from "@/assets/hotel-2.jpg";

const Hotels = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample hotel data
  const hotels = [
    {
      id: 1,
      name: "Kigali Serena Hotel",
      location: "Kigali City Center",
      rating: 4.8,
      reviews: 1240,
      price: 180,
      image: hotel1,
      amenities: ["Free WiFi", "Parking", "Restaurant", "Pool"],
      description: "Luxury hotel in the heart of Kigali with exceptional service."
    },
    {
      id: 2,
      name: "Hotel des Mille Collines",
      location: "Kigali",
      rating: 4.6,
      reviews: 890,
      price: 220,
      image: hotel2,
      amenities: ["Free WiFi", "Parking", "Restaurant", "Spa"],
      description: "Historic hotel known for its elegant ambiance and fine dining."
    },
    {
      id: 3,
      name: "Marriott Hotel Kigali",
      location: "Kigali Heights",
      rating: 4.9,
      reviews: 2100,
      price: 280,
      image: hotel1,
      amenities: ["Free WiFi", "Parking", "Restaurant", "Gym", "Pool"],
      description: "Modern luxury hotel with panoramic city views."
    },
    {
      id: 4,
      name: "The Retreat by Heaven",
      location: "Kigali",
      rating: 4.4,
      reviews: 650,
      price: 150,
      image: hotel2,
      amenities: ["Free WiFi", "Restaurant", "Garden"],
      description: "Boutique hotel offering a peaceful retreat in the city."
    }
  ];

  const getIcon = (amenity: string) => {
    switch (amenity) {
      case "Free WiFi":
        return <Wifi className="h-3 w-3" />;
      case "Parking":
        return <Car className="h-3 w-3" />;
      case "Restaurant":
        return <Utensils className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
      </div>

      {/* Header Section */}
      <section className="bg-gradient-primary py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hotels in Rwanda
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover comfortable accommodations from budget-friendly options to luxury resorts
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search hotels by name or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70"
                  />
                </div>
                <Button variant="secondary" size="lg">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotels Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hotels.map((hotel) => (
              <Card
                key={hotel.id}
                className="overflow-hidden hover-lift cursor-pointer group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('bg-gradient-card');
                    }}
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90">
                      ${hotel.price}/night
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {hotel.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{hotel.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {hotel.location}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {hotel.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {hotel.amenities.slice(0, 3).map((amenity) => (
                      <Badge
                        key={amenity}
                        variant="outline"
                        className="text-xs flex items-center space-x-1"
                      >
                        {getIcon(amenity)}
                        <span>{amenity}</span>
                      </Badge>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{hotel.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {hotel.reviews} reviews
                    </span>
                    <Button size="sm" className="bg-gradient-primary hover:opacity-90" asChild>
                      <Link to={`/hotels/${hotel.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default Hotels;