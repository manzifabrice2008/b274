import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hotel, UtensilsCrossed, Building, Heart, Wine, ArrowRight } from "lucide-react";
import hotel1 from "@/assets/hotel-1.jpg";
import restaurant1 from "@/assets/restaurant-1.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import hospital1 from "@/assets/hospital-1.jpg";
import bar1 from "@/assets/bar-1.jpg";

const ServiceCards = () => {
  const services = [
    {
      name: "Hotels",
      icon: Hotel,
      description: "Comfortable stays from budget to luxury accommodations",
      path: "/hotels",
      color: "from-primary to-primary-glow",
      count: "150+ Hotels",
      image: hotel1
    },
    {
      name: "Restaurants",
      icon: UtensilsCrossed,
      description: "Authentic Rwandan cuisine and international dining",
      path: "/restaurants",
      color: "from-accent to-accent-glow",
      count: "200+ Restaurants",
      image: restaurant1
    },
    {
      name: "Apartments",
      icon: Building,
      description: "Modern apartments for short and long-term stays",
      path: "/apartments",
      color: "from-success to-success/80",
      count: "80+ Apartments",
      image: apartment1
    },
    {
      name: "Hospitals",
      icon: Heart,
      description: "Quality healthcare facilities and medical services",
      path: "/hospitals",
      color: "from-warning to-warning/80",
      count: "50+ Hospitals",
      image: hospital1
    },
    {
      name: "Bars",
      icon: Wine,
      description: "Vibrant nightlife and social drinking establishments",
      path: "/bars",
      color: "from-destructive to-destructive/80",
      count: "120+ Bars",
      image: bar1
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the best places across Rwanda, from comfortable hotels to
            exciting entertainment venues
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card
                key={service.name}
                className="group hover-lift cursor-pointer overflow-hidden border-0 shadow-card hover:shadow-elevated transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80 group-hover:opacity-70 transition-opacity`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <IconComponent className="h-12 w-12 text-white drop-shadow-lg" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="text-xs text-white bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                        {service.count}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold">{service.name}</h3>
                    </div>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <Button asChild variant="ghost" className="w-full group/button">
                      <Link to={service.path}>
                        Explore {service.name}
                        <ArrowRight className="h-4 w-4 ml-2 group-hover/button:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;