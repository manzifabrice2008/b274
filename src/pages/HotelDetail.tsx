import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Star, 
  MapPin, 
  Wifi, 
  Car, 
  UtensilsCrossed, 
  ArrowLeft, 
  Phone, 
  Mail,
  Waves,
  Dumbbell,
  Users,
  Calendar,
  CreditCard,
  MessageSquare,
  Send
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import hotel1 from "@/assets/hotel-1.jpg";
import hotel2 from "@/assets/hotel-2.jpg";

const HotelDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const { toast } = useToast();

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      toast({
        title: "Missing Information",
        description: "Please select check-in and check-out dates.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Booking Request Sent!",
      description: "Your booking request has been sent. You'll receive a confirmation email shortly.",
    });
  };

  const handleSendMessage = () => {
    if (!message || !customerName || !customerEmail) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to send a message.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Message Sent!",
      description: "Your message has been sent to the hotel. They'll respond shortly.",
    });
    setMessage("");
    setCustomerName("");
    setCustomerEmail("");
  };

  // Sample hotel data - in real app this would come from API
  const hotel = {
    id: parseInt(id || "1"),
    name: "Kigali Serena Hotel",
    location: "Kigali City Center, Kigali, Rwanda",
    rating: 4.8,
    reviews: 1240,
    price: 180,
    images: [hotel1, hotel2, hotel1, hotel2, hotel1, hotel2, hotel1, hotel2, hotel1, hotel2, hotel1],
    amenities: [
      { name: "Free WiFi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Parking", icon: <Car className="h-4 w-4" /> },
      { name: "Restaurant", icon: <UtensilsCrossed className="h-4 w-4" /> },
      { name: "Swimming Pool", icon: <Waves className="h-4 w-4" /> },
      { name: "Fitness Center", icon: <Dumbbell className="h-4 w-4" /> },
      { name: "Conference Rooms", icon: <Users className="h-4 w-4" /> }
    ],
    description: "Experience luxury at its finest at Kigali Serena Hotel, located in the heart of Rwanda's capital city. Our hotel offers world-class amenities, exceptional service, and breathtaking views of the surrounding hills. Whether you're here for business or leisure, we provide the perfect blend of comfort and elegance.",
    rooms: [
      { type: "Standard Room", price: 150, capacity: "2 guests", description: "Comfortable room with city view" },
      { type: "Deluxe Room", price: 180, capacity: "2 guests", description: "Spacious room with premium amenities" },
      { type: "Executive Suite", price: 280, capacity: "4 guests", description: "Luxurious suite with separate living area" },
      { type: "Presidential Suite", price: 450, capacity: "6 guests", description: "Ultimate luxury with panoramic city views" }
    ],
    contact: {
      phone: "+250 788 123 456",
      email: "reservations@serenahotel.rw",
      address: "KN 2 Ave, Kigali, Rwanda"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/hotels" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Hotels</span>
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
                  src={hotel.images[selectedImage]}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
              <div className="grid grid-cols-5 gap-2">
                {hotel.images.slice(0, 10).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${hotel.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{hotel.name}</h1>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{hotel.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{hotel.rating}</span>
                        <span>({hotel.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">From ${hotel.price}</p>
                    <p className="text-sm text-muted-foreground">per night</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border my-6"></div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">About This Hotel</h3>
                <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
              </div>

              <div className="border-t border-border my-6"></div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Amenities & Services</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {hotel.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {amenity.icon}
                      <span className="text-sm">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border my-6"></div>

              {/* Room Types */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Room Types & Pricing</h3>
                <div className="space-y-4">
                  {hotel.rooms.map((room, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{room.type}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{room.description}</p>
                            <div className="flex items-center space-x-2 text-sm">
                              <Users className="h-3 w-3" />
                              <span>{room.capacity}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-primary">${room.price}</p>
                            <p className="text-sm text-muted-foreground">per night</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="border-t border-border my-6"></div>

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{hotel.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>{hotel.contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{hotel.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Book Your Stay</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Check-in Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Check-out Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="number"
                        min="1"
                        max="10"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="border-t border-border my-4"></div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Price per night</span>
                      <span>${hotel.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service fee</span>
                      <span>$25</span>
                    </div>
                    <div className="border-t border-border my-2"></div>
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>${hotel.price + 25}</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-gradient-accent hover:opacity-90" 
                    size="lg"
                    onClick={handleBooking}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Business Card */}
            <Card className="sticky top-[28rem] mt-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-primary" />
                  Message Business
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Your Name</label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Your Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea
                      placeholder="Ask about special requests, availability, or any questions..."
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <Button 
                    className="w-full bg-gradient-primary hover:opacity-90"
                    onClick={handleSendMessage}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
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

export default HotelDetail;
