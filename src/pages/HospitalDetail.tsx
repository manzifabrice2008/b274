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
  Heart,
  Stethoscope,
  Ambulance,
  Shield
} from "lucide-react";
import hospital1 from "@/assets/hospital-1.jpg";
import hospital2 from "@/assets/hospital-2.jpg";

const HospitalDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [department, setDepartment] = useState("");

  // Sample hospital data
  const hospital = {
    id: parseInt(id || "1"),
    name: "King Faisal Hospital",
    location: "Kacyiru, Gasabo District, Kigali",
    rating: 4.8,
    reviews: 1543,
    type: "Referral Hospital",
    images: [hospital1, hospital2, hospital1, hospital2, hospital1, hospital2, hospital1, hospital2, hospital1, hospital2, hospital1],
    specialties: ["Cardiology", "Neurology", "Oncology", "Pediatrics", "Emergency Medicine", "Surgery"],
    description: "King Faisal Hospital is Rwanda's leading referral hospital, providing world-class healthcare services with state-of-the-art medical equipment and highly qualified medical professionals. Our commitment to excellence in patient care, medical education, and research makes us the preferred choice for comprehensive healthcare in Rwanda and the East African region.",
    services: [
      { name: "24/7 Emergency Care", icon: <Ambulance className="h-4 w-4" /> },
      { name: "Specialized Surgery", icon: <Stethoscope className="h-4 w-4" /> },
      { name: "ICU & Critical Care", icon: <Heart className="h-4 w-4" /> },
      { name: "Diagnostic Imaging", icon: <Shield className="h-4 w-4" /> },
      { name: "Laboratory Services", icon: <Users className="h-4 w-4" /> },
      { name: "Pharmacy", icon: <Heart className="h-4 w-4" /> }
    ],
    facilities: [
      { name: "Free WiFi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Parking Available", icon: <Car className="h-4 w-4" /> },
      { name: "Wheelchair Access", icon: <Users className="h-4 w-4" /> },
      { name: "Cafeteria", icon: <Users className="h-4 w-4" /> }
    ],
    departments: [
      { name: "Cardiology", description: "Heart and cardiovascular system care", consultationFee: 50 },
      { name: "Neurology", description: "Brain and nervous system disorders", consultationFee: 60 },
      { name: "Oncology", description: "Cancer diagnosis and treatment", consultationFee: 80 },
      { name: "Pediatrics", description: "Specialized care for children", consultationFee: 40 },
      { name: "Emergency Medicine", description: "24/7 emergency and trauma care", consultationFee: 30 },
      { name: "General Surgery", description: "Surgical procedures and operations", consultationFee: 70 }
    ],
    operatingHours: {
      emergency: "24/7",
      outpatient: "8:00 AM - 6:00 PM",
      visiting: "2:00 PM - 8:00 PM"
    },
    contact: {
      phone: "+250 788 123 000",
      emergency: "+250 788 911 911",
      email: "info@kfh.rw",
      address: "KG 544 St, Kacyiru, Kigali, Rwanda"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-20 md:pb-0">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" asChild>
          <Link to="/hospitals" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Hospitals</span>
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
                  src={hospital.images[selectedImage]}
                  alt={hospital.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Photo Gallery</h3>
              <div className="grid grid-cols-5 gap-2">
                {hospital.images.slice(0, 10).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${hospital.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Hospital Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{hospital.name}</h1>
                    <div className="flex items-center space-x-4 text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{hospital.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{hospital.rating}</span>
                        <span>({hospital.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {hospital.type}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {hospital.specialties.map((specialty, index) => (
                  <Badge key={index} variant="outline">
                    {specialty}
                  </Badge>
                ))}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">About This Hospital</h3>
                <p className="text-muted-foreground leading-relaxed">{hospital.description}</p>
              </div>

              <Separator />

              {/* Medical Services */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Medical Services</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {hospital.services.map((service, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {service.icon}
                      <span className="text-sm">{service.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Departments */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Departments & Consultation Fees</h3>
                <div className="space-y-3">
                  {hospital.departments.map((dept, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{dept.name}</h4>
                            <p className="text-sm text-muted-foreground">{dept.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-primary">${dept.consultationFee}</p>
                            <p className="text-xs text-muted-foreground">consultation</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Facilities */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Hospital Facilities</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {hospital.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      {facility.icon}
                      <span className="text-sm">{facility.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Operating Hours */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Operating Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                    <span className="font-medium text-red-700 dark:text-red-300">Emergency</span>
                    <span className="text-red-600 dark:text-red-400">{hospital.operatingHours.emergency}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Outpatient</span>
                    <span>{hospital.operatingHours.outpatient}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Visiting Hours</span>
                    <span>{hospital.operatingHours.visiting}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>General: {hospital.contact.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-red-500" />
                      <span>Emergency: {hospital.contact.emergency}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span>{hospital.contact.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{hospital.contact.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Book Appointment</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Department</label>
                    <select 
                      value={department} 
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full p-2 border border-input rounded-md bg-background"
                    >
                      <option value="">Select Department</option>
                      {hospital.departments.map((dept, index) => (
                        <option key={index} value={dept.name}>{dept.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Appointment Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="date"
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="time"
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Emergency Contact</p>
                    <p className="font-semibold text-red-600 dark:text-red-400">{hospital.contact.emergency}</p>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:opacity-90" size="lg">
                    <Stethoscope className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                  
                  <Button variant="outline" className="w-full" size="lg">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Hospital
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

export default HospitalDetail;