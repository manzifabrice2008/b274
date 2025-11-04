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
  Users,
  Calendar,
  CreditCard,
  Bed,
  Bath,
  Square,
  AirVent,
  Shield,
  Zap
} from "lucide-react";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";

const ApartmentDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [moveInDate, setMoveInDate] = useState("");
  const [leaseTerm, setLeaseTerm] = useState("12");

  // Sample apartment data
  const apartment = {
    id: parseInt(id || "1"),
    name: "Kigali Heights Luxury Apartment",
    location: "Kigali Heights, Gasabo District, Kigali",
    rating: 4.6,
    reviews: 234,
    price: 800,
    images: [apartment1, apartment2, apartment1, apartment2, apartment1, apartment2, apartment1, apartment2, apartment1, apartment2, apartment1],
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      floor: "12th Floor"
    },
    amenities: [
      { name: "Free WiFi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Parking Space", icon: <Car className="h-4 w-4" /> },
      { name: "Air Conditioning", icon: <AirVent className="h-4 w-4" /> },
      { name: "24/7 Security", icon: <Shield className="h-4 w-4" /> },
      { name: "Backup Generator", icon: <Zap className="h-4 w-4" /> },
      { name: "Gym & Pool", icon: <Users className="h-4 w-4" /> }
    ],
    description: "Experience luxury living in this stunning 2-bedroom apartment located in the prestigious Kigali Heights complex. This modern unit features floor-to-ceiling windows with breathtaking city views, premium finishes throughout, and access to world-class amenities. Perfect for professionals, couples, or small families seeking comfort and convenience in Rwanda's capital.",
    features: [
      "Modern kitchen with premium appliances",
      "Spacious living area with city views",
      "Master bedroom with en-suite bathroom",
      "Built-in wardrobes in all bedrooms",
      "Balcony with panoramic views",
      "High-speed internet ready",
      "24/7 concierge service",
      "Swimming pool and fitness center access"
    ],
    lease: {
      deposit: 1600, // 2 months
      utilities: 150, // per month
      maintenance: 100 // per month
    },
    contact: {
      phone: "+250 788 321 654",
      email: "leasing@kigaliheights.rw",
      address: "Kigali Heights Complex, KG 7 Ave, Kigali"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/apartments" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Apartments</span>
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
                  src={apartment.images[selectedImage]}
                  alt={apartment.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
              <div className="grid grid-cols-5 gap-2">
                {apartment.images.slice(0, 10).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${apartment.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Apartment Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{apartment.name}</h1>
                    <div className="flex items-center space-x-4 text-muted-foreground mb-4">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{apartment.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{apartment.rating}</span>
                        <span>({apartment.reviews} reviews)</span>
                      </div>
                    </div>
                    
                    {/* Apartment Specs */}
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <Bed className="h-4 w-4 text-primary" />
                        <span className="text-sm">{apartment.specs.bedrooms} Bedrooms</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Bath className="h-4 w-4 text-primary" />
                        <span className="text-sm">{apartment.specs.bathrooms} Bathrooms</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Square className="h-4 w-4 text-primary" />
                        <span className="text-sm">{apartment.specs.area} sq ft</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">${apartment.price}</p>
                    <p className="text-sm text-muted-foreground">per month</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">About This Apartment</h3>
                <p className="text-muted-foreground leading-relaxed">{apartment.description}</p>
              </div>

              <Separator />

              {/* Features */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {apartment.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 p-2">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Building Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {apartment.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {amenity.icon}
                      <span className="text-sm">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Lease Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Lease Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <h4 className="font-semibold mb-2">Security Deposit</h4>
                      <p className="text-2xl font-bold text-primary">${apartment.lease.deposit}</p>
                      <p className="text-sm text-muted-foreground">2 months rent</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <h4 className="font-semibold mb-2">Utilities (Est.)</h4>
                      <p className="text-2xl font-bold text-primary">${apartment.lease.utilities}</p>
                      <p className="text-sm text-muted-foreground">per month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <h4 className="font-semibold mb-2">Maintenance</h4>
                      <p className="text-2xl font-bold text-primary">${apartment.lease.maintenance}</p>
                      <p className="text-sm text-muted-foreground">per month</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{apartment.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>{apartment.contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{apartment.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Apply Now</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Move-in Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="date"
                        value={moveInDate}
                        onChange={(e) => setMoveInDate(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Lease Term (months)</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="number"
                        min="6"
                        max="24"
                        value={leaseTerm}
                        onChange={(e) => setLeaseTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monthly Rent</span>
                      <span>${apartment.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Security Deposit</span>
                      <span>${apartment.lease.deposit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Est. Utilities</span>
                      <span>${apartment.lease.utilities}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Maintenance Fee</span>
                      <span>${apartment.lease.maintenance}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total Monthly</span>
                      <span>${apartment.price + apartment.lease.utilities + apartment.lease.maintenance}</span>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:opacity-90" size="lg">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  
                  <Button variant="outline" className="w-full" size="lg">
                    Schedule Tour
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

export default ApartmentDetail;