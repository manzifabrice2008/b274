import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Loader2, ArrowRight, MapPin, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock data for search
const mockServices = [
  { id: 1, name: "Kigali Serena Hotel", category: "Hotels", region: "North", rating: 4.8, description: "Luxury hotel in the heart of Kigali", image: "/src/assets/hotel-1.jpg" },
  { id: 2, name: "Marriott Kigali", category: "Hotels", region: "Central", rating: 4.9, description: "International luxury hotel", image: "/src/assets/hotel-2.jpg" },
  { id: 3, name: "Heaven Restaurant", category: "Restaurants", region: "South", rating: 4.7, description: "Fine dining with local cuisine", image: "/src/assets/restaurant-1.jpg" },
  { id: 4, name: "Inzozi Nziza Restaurant", category: "Restaurants", region: "West", rating: 4.6, description: "Traditional Rwandan dishes", image: "/src/assets/restaurant-2.jpg" },
  { id: 5, name: "The Hut Bar & Grill", category: "Bars", region: "East", rating: 4.5, description: "Sports bar with great atmosphere", image: "/src/assets/bar-1.jpg" },
  { id: 6, name: "City Apartment", category: "Apartments", region: "Central", rating: 4.4, description: "Modern furnished apartment", image: "/src/assets/apartment-1.jpg" },
  { id: 7, name: "King Faisal Hospital", category: "Hospitals", region: "North", rating: 4.9, description: "Leading healthcare facility", image: "/src/assets/hospital-1.jpg" },
];

const regions = ["All", "North", "South", "East", "West", "Central"];
const categories = ["All", "Hotels", "Restaurants", "Bars", "Apartments", "Hospitals"];

export default function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [results, setResults] = useState(mockServices);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
          const filtered = mockServices.filter(service => {
            const matchesQuery = service.name.toLowerCase().includes(query.toLowerCase()) ||
                               service.description.toLowerCase().includes(query.toLowerCase()) ||
                               service.region.toLowerCase().includes(query.toLowerCase());
            const matchesTab = selectedTab === "All" || service.category === selectedTab;
            return matchesQuery && matchesTab;
          });
          setResults(filtered);
          setIsLoading(false);
          setIsOpen(true);
        }, 300);
      } else {
        setResults(mockServices);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, selectedTab]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && results[selectedIndex]) {
          handleSelectResult(results[selectedIndex]);
        } else if (query.trim()) {
          navigate(`/search?q=${encodeURIComponent(query)}&category=${selectedTab}`);
          setIsOpen(false);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleSelectResult = (service: any) => {
    const categoryPath = service.category.toLowerCase();
    navigate(`/${categoryPath}/${service.id}`);
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(-1);
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => 
      regex.test(part) ? <span key={i} className="bg-accent/30 dark:bg-accent/40 text-accent dark:text-accent-foreground font-semibold rounded px-1">{part}</span> : part
    );
  };

  const filteredResults = selectedTab === "All" ? results : results.filter(r => r.category === selectedTab);

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search hotels, restaurants, bars..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setIsOpen(true)}
          className="pl-10 pr-10 bg-background dark:bg-card border-input hover:border-primary/50 focus:border-primary transition-colors"
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover/95 backdrop-blur-sm border border-border rounded-lg shadow-elevated z-[100] max-h-96 overflow-hidden">
          {/* Category Tabs */}
          <div className="flex border-b border-border bg-card/80 p-2 gap-1 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedTab === category ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedTab(category)}
                className={cn(
                  "text-xs whitespace-nowrap transition-all",
                  selectedTab === category && "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Results */}
          <div className="max-h-80 overflow-y-auto">
            {filteredResults.length > 0 ? (
              <>
                {filteredResults.map((service, index) => (
                  <div
                    key={service.id}
                    onClick={() => handleSelectResult(service)}
                    className={cn(
                      "flex items-center gap-3 p-3 cursor-pointer border-b border-border/50 last:border-0 hover:bg-accent/10 dark:hover:bg-accent/20 transition-colors",
                      selectedIndex === index && "bg-accent/20 dark:bg-accent/30"
                    )}
                  >
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm text-foreground truncate">
                          {highlightMatch(service.name, query)}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {service.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {service.region}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-400" />
                          {service.rating}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}

                {/* See all results link */}
                <div className="p-3 border-t border-border bg-card/60">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      navigate(`/search?q=${encodeURIComponent(query)}&category=${selectedTab}`);
                      setIsOpen(false);
                    }}
                    className="w-full justify-between text-primary hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20"
                  >
                    <span>See all results for "{query}"</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="p-6 text-center bg-card/40">
                <div className="text-foreground font-medium mb-2">No results found for "{query}"</div>
                <p className="text-sm text-muted-foreground mb-4">
                  Try searching in nearby regions or different categories
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {regions.slice(1).map(region => (
                    <Button
                      key={region}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigate(`/region/${region.toLowerCase()}`);
                        setIsOpen(false);
                      }}
                      className="text-xs hover:bg-accent/10 dark:hover:bg-accent/20"
                    >
                      {region}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}