import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  MapPin, 
  Wifi, 
  Car, 
  ArrowLeft, 
  Phone, 
  Mail, 
  Clock,
  Users,
  Calendar,
  Music,
  Wine,
  Utensils,
  Shield
} from "lucide-react";
import bar1 from "@/assets/bar-1.jpg";

const BarDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const [partySize, setPartySize] = useState("4");

  // Sample bar data
  const bar = {
    id: parseInt(id || "1"),
    name: "Sky Lounge Kigali",
    location: "Nyarutarama, Gasabo District, Kigali",
    rating: 4.6,
    reviews: 678,
    priceRange: "$$-$$$",
    images: [bar1, bar1, bar1, bar1, bar1, bar1, bar1, bar1, bar1, bar1, bar1],
    atmosphere: ["Rooftop", "Live Music", "City Views", "Cocktail Bar"],
    description: "Experience Kigali's nightlife at its finest at Sky Lounge, the city's premier rooftop bar and entertainment venue. Located in the heart of Nyarutarama, we offer breathtaking panoramic views of the city skyline, expertly crafted cocktails, and an atmosphere that's perfect for both intimate conversations and lively celebrations. Our talented mixologists create signature cocktails using premium spirits and fresh local ingredients.",
    features: [
      { name: "Free WiFi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Valet Parking", icon: <Car className="h-4 w-4" /> },
      { name: "Live DJ", icon: <Music className="h-4 w-4" /> },
      { name: "VIP Area", icon: <Users className="h-4 w-4" /> },
      { name: "Security", icon: <Shield className="h-4 w-4" /> },
      { name: "Food Menu", icon: <Utensils className="h-4 w-4" /> }
    ],
    drinks: [
      { category: "Signature Cocktails", items: ["Kigali Sunset - $12", "Rwanda Coffee Martini - $14", "Thousand Hills Mojito - $11"] },
      { category: "Premium Spirits", items: ["Whiskey Selection - $15-25", "Vodka Premium - $12-20", "Gin & Tonic Variations - $10-16"] },
      { category: "Wine & Champagne", items: ["Local Wine Selection - $8-12", "International Wines - $15-30", "Champagne - $25-60"] },
      { category: "Beer & Local", items: ["Mutzig Beer - $4", "Primus Beer - $4", "International Beers - $6-8"] }
    ],
    events: [
      { day: "Monday", event: "Jazz Night - Live Jazz Music" },
      { day: "Wednesday", event: "Ladies Night - Special Offers" },
      { day: "Friday", event: "DJ Night - Electronic & Afrobeats" },
      { day: "Saturday", event: "Live Band - Local & International Acts" }
    ],
    openHours: {
      weekdays: "6:00 PM - 2:00 AM",
      weekends: "6:00 PM - 3:00 AM",
      closed: "Sundays"
    },
    contact: {
      phone: "+250 788 567 890",
      email: "reservations@skyloungekigali.rw",
      address: "KG 123 St, Nyarutarama, Kigali, Rwanda"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/bars" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Bars</span>
          </Link>
        </Button>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-6">
              <div className="aspect-video bg-muted rounded-xl overflow-hidden">
                <img
                  src={bar.images[selectedImage]}
                  alt={bar.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
              <div className="grid grid-cols-5 gap-2">
                {bar.images.slice(0, 10).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${bar.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bar Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{bar.name}</h1>
                    <div className="flex items-center space-x-4 text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{bar.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{bar.rating}</span>
                        <span>({bar.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm">{bar.openHours.weekdays}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {bar.priceRange}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {bar.atmosphere.map((vibe, index) => (
                  <Badge key={index} variant="outline">
                    {vibe}
                  </Badge>
                ))}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">About This Bar</h3>
                <p className="text-muted-foreground leading-relaxed">{bar.description}</p>
              </div>

              <Separator />

              {/* Features */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Features & Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {bar.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {feature.icon}
                      <span className="text-sm">{feature.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Drinks Menu */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Drinks Menu</h3>
                <div className="space-y-4">
                  {bar.drinks.map((section, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className="font-semibold mb-3 text-primary flex items-center space-x-2">
                          <Wine className="h-4 w-4" />
                          <span>{section.category}</span>
                        </h4>
                        <div className="space-y-2">
                          {section.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="text-sm text-muted-foreground">
                              {item}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Weekly Events */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Weekly Events</h3>
                <div className="space-y-3">
                  {bar.events.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Music className="h-4 w-4 text-primary" />
                        <span className="font-medium">{event.day}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{event.event}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Operating Hours */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Operating Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Monday - Thursday</span>
                    <span>{bar.openHours.weekdays}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Friday - Saturday</span>
                    <span>{bar.openHours.weekends}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                    <span className="font-medium text-red-700 dark:text-red-300">Sunday</span>
                    <span className="text-red-600 dark:text-red-400">{bar.openHours.closed}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{bar.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>{bar.contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{bar.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Reserve a Table</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Reservation Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="date"
                        value={reservationDate}
                        onChange={(e) => setReservationDate(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="time"
                        value={reservationTime}
                        onChange={(e) => setReservationTime(e.target.value)}
                        className="pl-10"
                        min="18:00"
                        max="02:00"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Party Size</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="number"
                        min="1"
                        max="20"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="text-center p-4 bg-gradient-primary/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Age Requirement</p>
                    <p className="font-semibold">18+ Only</p>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:opacity-90" size="lg">
                    <Wine className="h-4 w-4 mr-2" />
                    Reserve Table
                  </Button>
                  
                  <Button variant="outline" className="w-full" size="lg">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Bar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default BarDetail;