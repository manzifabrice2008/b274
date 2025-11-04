import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock, Music, Search, ArrowLeft, Wine, Users } from "lucide-react";
import bar1 from "@/assets/bar-1.jpg";

const Bars = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const bars = [
    {
      id: 1,
      name: "The Manor Hotel Bar",
      location: "Nyarutarama, Kigali",
      rating: 4.7,
      reviews: 534,
      image: bar1,
      atmosphere: ["Upscale", "Quiet", "Business"],
      description: "Sophisticated hotel bar with premium cocktails and elegant atmosphere.",
      features: ["Live Jazz", "Premium Cocktails", "Wine Selection", "Outdoor Terrace"],
      openHours: "6:00 PM - 2:00 AM",
      priceRange: "$$$"
    },
    {
      id: 2,
      name: "Papyrus Bar",
      location: "Kimihurura, Kigali",
      rating: 4.5,
      reviews: 789,
      image: bar1,
      atmosphere: ["Casual", "Lively", "Social"],
      description: "Popular local bar with great music and vibrant nightlife scene.",
      features: ["Live Music", "Dance Floor", "Local Beers", "Karaoke"],
      openHours: "7:00 PM - 3:00 AM",
      priceRange: "$$"
    },
    {
      id: 3,
      name: "Sundowner Bar",
      location: "Kigali Heights",
      rating: 4.8,
      reviews: 423,
      image: bar1,
      atmosphere: ["Rooftop", "Scenic", "Romantic"],
      description: "Rooftop bar with stunning city views and craft cocktails.",
      features: ["City Views", "Craft Cocktails", "Sunset Views", "Private Events"],
      openHours: "5:00 PM - 1:00 AM",
      priceRange: "$$$"
    },
    {
      id: 4,
      name: "Heaven Nightclub & Bar",
      location: "City Center, Kigali",
      rating: 4.4,
      reviews: 892,
      image: bar1,
      atmosphere: ["Nightclub", "Energetic", "Young Crowd"],
      description: "Premier nightclub destination with top DJs and dance floors.",
      features: ["DJ Sets", "Dance Floor", "VIP Section", "Bottle Service"],
      openHours: "9:00 PM - 4:00 AM",
      priceRange: "$$-$$$"
    }
  ];

  const getFeatureIcon = (feature: string) => {
    switch (feature) {
      case "Live Jazz":
      case "Live Music":
      case "DJ Sets":
        return <Music className="h-3 w-3" />;
      case "Wine Selection":
      case "Premium Cocktails":
      case "Craft Cocktails":
        return <Wine className="h-3 w-3" />;
      case "VIP Section":
      case "Private Events":
        return <Users className="h-3 w-3" />;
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
              Bars & Nightlife in Rwanda
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover the best bars, nightclubs, and entertainment venues for unforgettable nights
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
                    placeholder="Search bars by name or atmosphere..."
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

      {/* Bars Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bars.map((bar) => (
              <Card
                key={bar.id}
                className="overflow-hidden hover-lift cursor-pointer group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={bar.image}
                    alt={bar.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90">
                      {bar.priceRange}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {bar.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{bar.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {bar.location}
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Clock className="h-3 w-3 mr-1" />
                    {bar.openHours}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {bar.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {bar.atmosphere.slice(0, 2).map((mood) => (
                      <Badge
                        key={mood}
                        variant="outline"
                        className="text-xs"
                      >
                        {mood}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {bar.features.slice(0, 3).map((feature) => (
                      <Badge
                        key={feature}
                        variant="outline"
                        className="text-xs flex items-center space-x-1"
                      >
                        {getFeatureIcon(feature)}
                        <span>{feature}</span>
                      </Badge>
                    ))}
                    {bar.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{bar.features.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {bar.reviews} reviews
                    </span>
                    <Button size="sm" className="bg-gradient-primary hover:opacity-90" asChild>
                      <Link to={`/bars/${bar.id}`}>View Details</Link>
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

export default Bars;