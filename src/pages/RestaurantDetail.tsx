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
  Utensils, 
  ArrowLeft, 
  Phone, 
  Mail, 
  Clock,
  Users,
  Calendar,
  ChefHat
} from "lucide-react";
import restaurant1 from "@/assets/restaurant-1.jpg";
import restaurant2 from "@/assets/restaurant-2.jpg";

const RestaurantDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const [partySize, setPartySize] = useState("2");

  // Sample restaurant data
  const restaurant = {
    id: parseInt(id || "1"),
    name: "Repub Lounge",
    location: "Kigali City Center, Kigali, Rwanda",
    rating: 4.7,
    reviews: 890,
    priceRange: "$$-$$$",
    images: [restaurant1, restaurant2, restaurant1, restaurant2, restaurant1, restaurant2, restaurant1, restaurant2, restaurant1, restaurant2, restaurant1],
    cuisine: ["International", "African", "Continental"],
    description: "Upscale dining experience with panoramic city views and innovative cuisine. Our chefs combine traditional Rwandan flavors with international techniques to create unforgettable dishes. The restaurant features a sophisticated atmosphere perfect for business dinners, romantic evenings, or special celebrations.",
    features: [
      { name: "Free WiFi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Parking Available", icon: <Car className="h-4 w-4" /> },
      { name: "Live Music", icon: <Utensils className="h-4 w-4" /> },
      { name: "Outdoor Seating", icon: <Users className="h-4 w-4" /> },
      { name: "Private Dining", icon: <ChefHat className="h-4 w-4" /> },
      { name: "Bar & Cocktails", icon: <Utensils className="h-4 w-4" /> }
    ],
    openHours: {
      weekdays: "11:00 AM - 11:00 PM",
      weekends: "10:00 AM - 12:00 AM"
    },
    menu: [
      { category: "Appetizers", items: ["Rwandan Spring Rolls - $12", "Grilled Halloumi - $15", "Beef Carpaccio - $18"] },
      { category: "Main Courses", items: ["Ibirayi n'Amaru (Potato & Beef) - $25", "Grilled Tilapia - $28", "Ribeye Steak - $35"] },
      { category: "Desserts", items: ["Banana Flambe - $12", "Chocolate Lava Cake - $14", "Traditional Rwandan Honey Cake - $10"] }
    ],
    contact: {
      phone: "+250 788 456 789",
      email: "info@republounge.rw",
      address: "KG 5 Ave, Kigali, Rwanda"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/restaurants" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Restaurants</span>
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
                  src={restaurant.images[selectedImage]}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
              <div className="grid grid-cols-5 gap-2">
                {restaurant.images.slice(0, 10).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${restaurant.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Restaurant Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
                    <div className="flex items-center space-x-4 text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{restaurant.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{restaurant.rating}</span>
                        <span>({restaurant.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm">{restaurant.openHours.weekdays}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {restaurant.priceRange}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {restaurant.cuisine.map((cuisine, index) => (
                  <Badge key={index} variant="outline">
                    {cuisine}
                  </Badge>
                ))}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">About This Restaurant</h3>
                <p className="text-muted-foreground leading-relaxed">{restaurant.description}</p>
              </div>

              <Separator />

              {/* Features */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Features & Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {restaurant.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {feature.icon}
                      <span className="text-sm">{feature.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Menu Preview */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Menu Highlights</h3>
                <div className="space-y-4">
                  {restaurant.menu.map((section, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className="font-semibold mb-3 text-primary">{section.category}</h4>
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

              {/* Operating Hours */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Operating Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Monday - Friday</span>
                    <span>{restaurant.openHours.weekdays}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Saturday - Sunday</span>
                    <span>{restaurant.openHours.weekends}</span>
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
                    <span>{restaurant.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>{restaurant.contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{restaurant.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Make a Reservation</h3>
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
                  
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Estimated wait time</p>
                    <p className="font-semibold">15-30 minutes</p>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:opacity-90" size="lg">
                    <Utensils className="h-4 w-4 mr-2" />
                    Reserve Table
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

export default RestaurantDetail;