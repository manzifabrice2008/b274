import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Utensils, Car, Wifi, Search, ArrowLeft, Clock } from "lucide-react";
import restaurant1 from "@/assets/restaurant-1.jpg";
import restaurant2 from "@/assets/restaurant-2.jpg";

const Restaurants = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const restaurants = [
    {
      id: 1,
      name: "Repub Lounge",
      location: "Kigali City Center",
      rating: 4.7,
      reviews: 890,
      priceRange: "$$-$$$",
      image: restaurant1,
      cuisine: ["International", "African", "Continental"],
      description: "Upscale dining experience with panoramic city views and innovative cuisine.",
      features: ["Free WiFi", "Parking", "Live Music", "Outdoor Seating"],
      openHours: "11:00 AM - 11:00 PM"
    },
    {
      id: 2,
      name: "The Hut",
      location: "Kimihurura",
      rating: 4.5,
      reviews: 654,
      priceRange: "$$",
      image: restaurant2,
      cuisine: ["Traditional", "Rwandan", "Grilled"],
      description: "Authentic Rwandan cuisine in a traditional setting with local ingredients.",
      features: ["Free WiFi", "Traditional Music", "Garden Seating"],
      openHours: "10:00 AM - 10:00 PM"
    },
    {
      id: 3,
      name: "Kiseki Restaurant",
      location: "Nyarutarama",
      rating: 4.8,
      reviews: 1120,
      priceRange: "$$$",
      image: restaurant1,
      cuisine: ["Asian", "Japanese", "Sushi"],
      description: "Premium Japanese dining with fresh sushi and contemporary Asian dishes.",
      features: ["Free WiFi", "Parking", "Private Dining", "Sake Bar"],
      openHours: "6:00 PM - 12:00 AM"
    },
    {
      id: 4,
      name: "Pili Pili Restaurant",
      location: "Kacyiru",
      rating: 4.4,
      reviews: 456,
      priceRange: "$-$$",
      image: restaurant2,
      cuisine: ["African", "Continental", "Vegetarian"],
      description: "Casual dining with a mix of African and international flavors.",
      features: ["Free WiFi", "Family Friendly", "Takeaway"],
      openHours: "8:00 AM - 9:00 PM"
    }
  ];

  const getFeatureIcon = (feature: string) => {
    switch (feature) {
      case "Free WiFi":
        return <Wifi className="h-3 w-3" />;
      case "Parking":
        return <Car className="h-3 w-3" />;
      case "Live Music":
      case "Traditional Music":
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
              Restaurants in Rwanda
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover amazing dining experiences from traditional Rwandan cuisine to international flavors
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
                    placeholder="Search restaurants by name or cuisine..."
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

      {/* Restaurants Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restaurants.map((restaurant) => (
              <Card
                key={restaurant.id}
                className="overflow-hidden hover-lift cursor-pointer group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90">
                      {restaurant.priceRange}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {restaurant.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{restaurant.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {restaurant.location}
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Clock className="h-3 w-3 mr-1" />
                    {restaurant.openHours}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {restaurant.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {restaurant.cuisine.slice(0, 2).map((cuisine) => (
                      <Badge
                        key={cuisine}
                        variant="outline"
                        className="text-xs"
                      >
                        {cuisine}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {restaurant.features.slice(0, 3).map((feature) => (
                      <Badge
                        key={feature}
                        variant="outline"
                        className="text-xs flex items-center space-x-1"
                      >
                        {getFeatureIcon(feature)}
                        <span>{feature}</span>
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {restaurant.reviews} reviews
                    </span>
                    <Button size="sm" className="bg-gradient-primary hover:opacity-90" asChild>
                      <Link to={`/restaurants/${restaurant.id}`}>View Details</Link>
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

export default Restaurants;