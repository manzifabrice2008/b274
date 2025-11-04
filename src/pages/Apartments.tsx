import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Wifi, Car, Home, Search, ArrowLeft, Bed, Bath } from "lucide-react";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";

const Apartments = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const apartments = [
    {
      id: 1,
      name: "Kigali Heights Residence",
      location: "Kigali Heights",
      rating: 4.6,
      reviews: 234,
      price: 800,
      image: apartment1,
      bedrooms: 2,
      bathrooms: 2,
      area: "120 sqm",
      description: "Modern apartment with panoramic city views and premium amenities.",
      amenities: ["Free WiFi", "Parking", "Swimming Pool", "Gym", "Security"],
      type: "Furnished"
    },
    {
      id: 2,
      name: "Nyarutarama Luxury Flats",
      location: "Nyarutarama",
      rating: 4.8,
      reviews: 456,
      price: 1200,
      image: apartment2,
      bedrooms: 3,
      bathrooms: 3,
      area: "180 sqm",
      description: "Luxury furnished apartment in prime location with garden views.",
      amenities: ["Free WiFi", "Parking", "Garden", "Balcony", "24/7 Security"],
      type: "Furnished"
    },
    {
      id: 3,
      name: "Kimihurura Garden Apartments",
      location: "Kimihurura",
      rating: 4.4,
      reviews: 189,
      price: 600,
      image: apartment1,
      bedrooms: 1,
      bathrooms: 1,
      area: "80 sqm",
      description: "Cozy apartment perfect for professionals and small families.",
      amenities: ["Free WiFi", "Parking", "Garden Access"],
      type: "Semi-Furnished"
    },
    {
      id: 4,
      name: "Kacyiru Modern Suites",
      location: "Kacyiru",
      rating: 4.5,
      reviews: 312,
      price: 950,
      image: apartment2,
      bedrooms: 2,
      bathrooms: 2,
      area: "140 sqm",
      description: "Contemporary design apartment with modern facilities and great location.",
      amenities: ["Free WiFi", "Parking", "Elevator", "Backup Generator"],
      type: "Furnished"
    }
  ];

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "Free WiFi":
        return <Wifi className="h-3 w-3" />;
      case "Parking":
        return <Car className="h-3 w-3" />;
      case "Swimming Pool":
      case "Garden":
        return <Home className="h-3 w-3" />;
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
              Apartments in Rwanda
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Find your perfect home with modern apartments and luxury residences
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
                    placeholder="Search apartments by location or name..."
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

      {/* Apartments Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {apartments.map((apartment) => (
              <Card
                key={apartment.id}
                className="overflow-hidden hover-lift cursor-pointer group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={apartment.image}
                    alt={apartment.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90">
                      ${apartment.price}/month
                    </Badge>
                  </div>
                  <div className="absolute top-3 left-3">
                    <Badge variant="outline" className="bg-white/90 text-foreground">
                      {apartment.type}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {apartment.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{apartment.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {apartment.location}
                  </div>

                  <div className="flex items-center justify-between text-sm mb-3">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Bed className="h-4 w-4" />
                        <span>{apartment.bedrooms} bed</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Bath className="h-4 w-4" />
                        <span>{apartment.bathrooms} bath</span>
                      </div>
                    </div>
                    <span className="text-muted-foreground">{apartment.area}</span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {apartment.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {apartment.amenities.slice(0, 3).map((amenity) => (
                      <Badge
                        key={amenity}
                        variant="outline"
                        className="text-xs flex items-center space-x-1"
                      >
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </Badge>
                    ))}
                    {apartment.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{apartment.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {apartment.reviews} reviews
                    </span>
                    <Button size="sm" className="bg-gradient-primary hover:opacity-90" asChild>
                      <Link to={`/apartments/${apartment.id}`}>View Details</Link>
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

export default Apartments;