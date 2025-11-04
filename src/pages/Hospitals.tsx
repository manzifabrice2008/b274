import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Phone, Clock, Search, ArrowLeft, Heart, Stethoscope } from "lucide-react";
import hospital1 from "@/assets/hospital-1.jpg";
import hospital2 from "@/assets/hospital-2.jpg";

const Hospitals = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const hospitals = [
    {
      id: 1,
      name: "King Faisal Hospital",
      location: "Kacyiru, Kigali",
      rating: 4.8,
      reviews: 1456,
      image: hospital1,
      specialties: ["General Medicine", "Surgery", "Pediatrics", "Cardiology"],
      description: "Leading tertiary care hospital with world-class medical facilities and specialists.",
      services: ["24/7 Emergency", "Pharmacy", "Laboratory", "Radiology"],
      phone: "+250 788 123 456",
      hours: "24/7",
      type: "Private Hospital"
    },
    {
      id: 2,
      name: "University Teaching Hospital",
      location: "Butare",
      rating: 4.6,
      reviews: 892,
      image: hospital2,
      specialties: ["General Medicine", "Teaching", "Research", "Surgery"],
      description: "Major teaching hospital affiliated with university medical programs.",
      services: ["Emergency Care", "Outpatient", "Inpatient", "Training"],
      phone: "+250 788 654 321",
      hours: "24/7",
      type: "Public Hospital"
    },
    {
      id: 3,
      name: "Kanombe Military Hospital",
      location: "Kanombe, Kigali",
      rating: 4.5,
      reviews: 567,
      image: hospital1,
      specialties: ["Military Medicine", "General Care", "Surgery", "Trauma"],
      description: "Military hospital providing comprehensive healthcare services.",
      services: ["Emergency Care", "Surgery", "Pharmacy", "Laboratory"],
      phone: "+250 788 789 123",
      hours: "24/7",
      type: "Military Hospital"
    },
    {
      id: 4,
      name: "Kibagabaga Hospital",
      location: "Gasabo, Kigali",
      rating: 4.4,
      reviews: 678,
      image: hospital2,
      specialties: ["General Medicine", "Maternity", "Pediatrics", "Surgery"],
      description: "District hospital serving the community with quality healthcare services.",
      services: ["Maternity Ward", "Pediatrics", "General Medicine", "Pharmacy"],
      phone: "+250 788 456 789",
      hours: "24/7",
      type: "District Hospital"
    }
  ];

  const getServiceIcon = (service: string) => {
    switch (service) {
      case "24/7 Emergency":
      case "Emergency Care":
        return <Heart className="h-3 w-3" />;
      case "Surgery":
        return <Stethoscope className="h-3 w-3" />;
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
              Hospitals in Rwanda
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Find quality healthcare facilities and medical services across Rwanda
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
                    placeholder="Search hospitals by name or specialty..."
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

      {/* Hospitals Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hospitals.map((hospital) => (
              <Card
                key={hospital.id}
                className="overflow-hidden hover-lift cursor-pointer group"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90">
                      {hospital.type}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">
                      {hospital.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{hospital.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {hospital.location}
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Clock className="h-3 w-3 mr-1" />
                    {hospital.hours}
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Phone className="h-3 w-3 mr-1" />
                    {hospital.phone}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {hospital.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {hospital.specialties.slice(0, 2).map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="outline"
                        className="text-xs"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {hospital.services.slice(0, 3).map((service) => (
                      <Badge
                        key={service}
                        variant="outline"
                        className="text-xs flex items-center space-x-1"
                      >
                        {getServiceIcon(service)}
                        <span>{service}</span>
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {hospital.reviews} reviews
                    </span>
                    <Button size="sm" className="bg-gradient-primary hover:opacity-90" asChild>
                      <Link to={`/hospitals/${hospital.id}`}>View Details</Link>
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

export default Hospitals;