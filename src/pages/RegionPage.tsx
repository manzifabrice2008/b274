import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Star, Filter, Grid, List } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data for regions
const regionData = {
  north: {
    name: "Northern Province",
    description: "Home to Rwanda's stunning volcanoes and mountain gorillas, featuring luxury eco-lodges and adventure tourism.",
    highlights: ["Volcanoes National Park", "Mountain Gorilla Trekking", "Lake Ruhondo", "Musanze City"],
    services: [
      { id: 1, name: "Kigali Serena Hotel", category: "Hotels", rating: 4.8, image: "/src/assets/hotel-1.jpg", price: "$120/night" },
      { id: 7, name: "King Faisal Hospital", category: "Hospitals", rating: 4.9, image: "/src/assets/hospital-1.jpg", price: "Emergency" },
    ]
  },
  south: {
    name: "Southern Province",
    description: "Rich in culture and history, known for traditional crafts, the National Museum, and beautiful landscapes.",
    highlights: ["Nyanza Royal Palace", "National Museum", "Murambi Genocide Memorial", "Butare University"],
    services: [
      { id: 3, name: "Heaven Restaurant", category: "Restaurants", rating: 4.7, image: "/src/assets/restaurant-1.jpg", price: "$25/meal" },
    ]
  },
  east: {
    name: "Eastern Province",
    description: "Gateway to Akagera National Park with its big game safari experiences and beautiful lakeside locations.",
    highlights: ["Akagera National Park", "Lake Ihema", "Kayonza Town", "Safari Experiences"],
    services: [
      { id: 5, name: "The Hut Bar & Grill", category: "Bars", rating: 4.5, image: "/src/assets/bar-1.jpg", price: "$8/drink" },
    ]
  },
  west: {
    name: "Western Province",
    description: "Home to Lake Kivu and the Congo Nile Trail, perfect for water sports and scenic mountain views.",
    highlights: ["Lake Kivu", "Congo Nile Trail", "Rubavu Town", "Hot Springs"],
    services: [
      { id: 4, name: "Inzozi Nziza Restaurant", category: "Restaurants", rating: 4.6, image: "/src/assets/restaurant-2.jpg", price: "$18/meal" },
    ]
  },
  central: {
    name: "Central Province (Kigali)",
    description: "The capital region featuring modern amenities, business districts, and the heart of Rwanda's economic activity.",
    highlights: ["Kigali City Center", "Kigali Genocide Memorial", "Modern Shopping Malls", "Business District"],
    services: [
      { id: 2, name: "Marriott Kigali", category: "Hotels", rating: 4.9, image: "/src/assets/hotel-2.jpg", price: "$150/night" },
      { id: 6, name: "City Apartment", category: "Apartments", rating: 4.4, image: "/src/assets/apartment-1.jpg", price: "$80/night" },
    ]
  }
};

const categories = ["All", "Hotels", "Restaurants", "Bars", "Apartments", "Hospitals"];

export default function RegionPage() {
  const { regionName } = useParams<{ regionName: string }>();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("rating");

  const region = regionData[regionName?.toLowerCase() as keyof typeof regionData];

  if (!region) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-4">Region Not Found</h1>
              <p className="text-muted-foreground mb-6">The requested region could not be found.</p>
              <Button asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const filteredServices = region.services.filter(service => 
    selectedCategory === "All" || service.category === selectedCategory
  ).sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-8 pb-20 md:pb-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </Button>

          {/* Region Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-primary" />
              <h1 className="text-3xl font-bold">{region.name}</h1>
            </div>
            <p className="text-muted-foreground text-lg mb-6 max-w-3xl">
              {region.description}
            </p>
            
            {/* Highlights */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Regional Highlights</h2>
              <div className="flex flex-wrap gap-2">
                {region.highlights.map((highlight, index) => (
                  <Badge key={index} variant="outline" className="px-3 py-1">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Services in {region.name}</h2>
            <p className="text-muted-foreground mb-6">
              Found {filteredServices.length} services in this region
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    selectedCategory === category && "bg-primary text-primary-foreground"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 text-sm border border-input rounded-md bg-background"
              >
                <option value="rating">Sort by Rating</option>
                <option value="name">Sort by Name</option>
              </select>

              <div className="flex border border-input rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none border-0"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none border-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Services Grid/List */}
          {filteredServices.length > 0 ? (
            <div className={cn(
              viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            )}>
              {filteredServices.map((service) => (
                <Card 
                  key={service.id} 
                  className={cn(
                    "overflow-hidden hover-lift cursor-pointer",
                    viewMode === "list" && "flex flex-row"
                  )}
                >
                  <div className={cn(
                    viewMode === "list" ? "w-48 flex-shrink-0" : "aspect-video"
                  )}>
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className={cn(
                    "p-4",
                    viewMode === "list" && "flex-1 flex flex-col justify-between"
                  )}>
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-lg">{service.name}</h3>
                        <Badge variant="secondary">{service.category}</Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {region.name}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-400" />
                          {service.rating}
                        </div>
                        <span className="font-medium text-foreground">{service.price}</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-accent hover:opacity-90"
                      asChild
                    >
                      <Link to={`/${service.category.toLowerCase()}/${service.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                No {selectedCategory === "All" ? "services" : selectedCategory.toLowerCase()} found in {region.name}
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Try selecting a different category or explore other regions
              </p>
              <Button 
                variant="outline" 
                onClick={() => setSelectedCategory("All")}
              >
                Show All Services
              </Button>
            </div>
          )}

          {/* Region Navigation */}
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Explore Other Regions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(regionData)
                .filter(([key]) => key !== regionName?.toLowerCase())
                .map(([key, regionInfo]) => (
                <Button
                  key={key}
                  variant="outline"
                  asChild
                  className="h-auto p-4 text-left justify-start"
                >
                  <Link to={`/region/${key}`}>
                    <div>
                      <div className="font-medium">{regionInfo.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {regionInfo.services.length} services
                      </div>
                    </div>
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}