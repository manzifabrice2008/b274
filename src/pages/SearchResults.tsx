import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Star, Grid, List, Filter, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data (same as GlobalSearch)
const mockServices = [
  { id: 1, name: "Kigali Serena Hotel", category: "Hotels", region: "North", rating: 4.8, description: "Luxury hotel in the heart of Kigali", image: "/src/assets/hotel-1.jpg", price: "$120/night" },
  { id: 2, name: "Marriott Kigali", category: "Hotels", region: "Central", rating: 4.9, description: "International luxury hotel", image: "/src/assets/hotel-2.jpg", price: "$150/night" },
  { id: 3, name: "Heaven Restaurant", category: "Restaurants", region: "South", rating: 4.7, description: "Fine dining with local cuisine", image: "/src/assets/restaurant-1.jpg", price: "$25/meal" },
  { id: 4, name: "Inzozi Nziza Restaurant", category: "Restaurants", region: "West", rating: 4.6, description: "Traditional Rwandan dishes", image: "/src/assets/restaurant-2.jpg", price: "$18/meal" },
  { id: 5, name: "The Hut Bar & Grill", category: "Bars", region: "East", rating: 4.5, description: "Sports bar with great atmosphere", image: "/src/assets/bar-1.jpg", price: "$8/drink" },
  { id: 6, name: "City Apartment", category: "Apartments", region: "Central", rating: 4.4, description: "Modern furnished apartment", image: "/src/assets/apartment-1.jpg", price: "$80/night" },
  { id: 7, name: "King Faisal Hospital", category: "Hospitals", region: "North", rating: 4.9, description: "Leading healthcare facility", image: "/src/assets/hospital-1.jpg", price: "Emergency" },
];

const regions = ["All", "North", "South", "East", "West", "Central"];
const categories = ["All", "Hotels", "Restaurants", "Bars", "Apartments", "Hospitals"];

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);

  const query = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "All";

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredResults = mockServices.filter(service => {
    const matchesQuery = !query || 
      service.name.toLowerCase().includes(query.toLowerCase()) ||
      service.description.toLowerCase().includes(query.toLowerCase());
    const matchesRegion = selectedRegion === "All" || service.region === selectedRegion;
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    return matchesQuery && matchesRegion && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const updateFilters = (region: string, category: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) params.set("q", query);
    if (category !== "All") params.set("category", category);
    else params.delete("category");
    if (region !== "All") params.set("region", region);
    else params.delete("region");
    setSearchParams(params);
  };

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

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {query ? `Search Results for "${query}"` : "Browse Services"}
            </h1>
            <p className="text-muted-foreground">
              Found {filteredResults.length} results
              {selectedRegion !== "All" && ` in ${selectedRegion}`}
              {selectedCategory !== "All" && ` • ${selectedCategory}`}
            </p>
          </div>

          {/* Region Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {regions.map((region) => (
              <Button
                key={region}
                variant={selectedRegion === region ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedRegion(region);
                  updateFilters(region, selectedCategory);
                }}
                className={cn(
                  "rounded-full transition-all",
                  selectedRegion === region 
                    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                    : "hover:bg-accent/10 dark:hover:bg-accent/20"
                )}
              >
                <MapPin className="h-3 w-3 mr-1" />
                {region}
              </Button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(category);
                    updateFilters(selectedRegion, category);
                  }}
                  className={cn(
                    "transition-all",
                    selectedCategory === category 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                      : "hover:bg-accent/10 dark:hover:bg-accent/20"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="sm:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 text-sm border border-input rounded-md bg-background dark:bg-card text-foreground hover:border-primary/50 transition-colors"
              >
                <option value="rating">Sort by Rating</option>
                <option value="name">Sort by Name</option>
              </select>

              <div className="flex border border-input rounded-md bg-background dark:bg-card">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-r-none border-0",
                    viewMode === "grid" 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-accent/10 dark:hover:bg-accent/20"
                  )}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded-l-none border-0",
                    viewMode === "list" 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-accent/10 dark:hover:bg-accent/20"
                  )}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredResults.length > 0 ? (
            <div className={cn(
              viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            )}>
              {filteredResults.map((service) => (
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
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {service.region}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-400" />
                          {service.rating}
                        </div>
                        <span className="font-medium text-foreground">{service.price}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        {service.description}
                      </p>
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
                No results found for your search criteria
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Try adjusting your filters or searching in different regions
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {regions.slice(1).map(region => (
                  <Button
                    key={region}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedRegion(region);
                      updateFilters(region, "All");
                    }}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}