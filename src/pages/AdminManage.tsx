import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Hotel, Building2, Utensils, Wine, Cross, PlusCircle, Edit2, Trash2 } from "lucide-react";

type Service = {
  id: string;
  name: string;
  description: string;
  location: string;
  region: string;
  rating: number;
  image_url: string;
  [key: string]: any;
};

type ServiceType = "hotels" | "restaurants" | "bars" | "apartments" | "hospitals";

const AdminManage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<{ [key in ServiceType]: Service[] }>({
    hotels: [],
    restaurants: [],
    bars: [],
    apartments: [],
    hospitals: []
  });
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentType, setCurrentType] = useState<ServiceType>("hotels");
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/login");
        return;
      }

      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .single();

      if (!roleData) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);
      await loadAllServices();
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const loadAllServices = async () => {
    const types: ServiceType[] = ["hotels", "restaurants", "bars", "apartments", "hospitals"];
    const newServices: any = {};

    for (const type of types) {
      const { data } = await supabase.from(type).select("*").order("created_at", { ascending: false });
      newServices[type] = data || [];
    }

    setServices(newServices);
  };

  const handleAdd = (type: ServiceType) => {
    setCurrentType(type);
    setSelectedService(null);
    setFormData({});
    setIsDialogOpen(true);
  };

  const handleEdit = (service: Service, type: ServiceType) => {
    setCurrentType(type);
    setSelectedService(service);
    setFormData(service);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string, type: ServiceType) => {
    try {
      const { error } = await supabase.from(type).delete().eq("id", id);
      
      if (error) throw error;

      toast({ title: "Deleted successfully" });
      await loadAllServices();
    } catch (error: any) {
      toast({
        title: "Error deleting",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async () => {
    try {
      if (selectedService) {
        const { error } = await supabase
          .from(currentType)
          .update(formData)
          .eq("id", selectedService.id);
        
        if (error) throw error;
        toast({ title: "Updated successfully" });
      } else {
        const { error } = await supabase.from(currentType).insert([formData]);
        
        if (error) throw error;
        toast({ title: "Added successfully" });
      }

      setIsDialogOpen(false);
      await loadAllServices();
    } catch (error: any) {
      toast({
        title: "Error saving",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 pb-20 md:pb-8">
          <Card className="max-w-2xl mx-auto mt-8">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Admin Access Required</CardTitle>
              <CardDescription className="text-center">
                You need admin privileges to manage services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-2">How to Grant Admin Access:</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Open the Lovable Cloud backend dashboard</li>
                  <li>Go to the Database section</li>
                  <li>Run this SQL query to grant admin access to your account:</li>
                </ol>
                <div className="mt-3 bg-background p-3 rounded border font-mono text-xs overflow-x-auto">
                  <code>
                    INSERT INTO user_roles (user_id, role)<br/>
                    VALUES (auth.uid(), 'admin');
                  </code>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Note: Make sure you're logged in when running this query
                </p>
              </div>
              <div className="flex justify-center gap-4 mt-6">
                <Button variant="outline" onClick={() => navigate("/")}>
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  const getIcon = (type: ServiceType) => {
    const icons = {
      hotels: <Hotel className="h-5 w-5" />,
      restaurants: <Utensils className="h-5 w-5" />,
      bars: <Wine className="h-5 w-5" />,
      apartments: <Building2 className="h-5 w-5" />,
      hospitals: <Cross className="h-5 w-5" />
    };
    return icons[type];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 pb-20 md:pb-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Management</h1>
          <Button variant="outline" onClick={() => navigate("/")}>Back to Home</Button>
        </div>

        <Tabs defaultValue="hotels" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="hotels">Hotels</TabsTrigger>
            <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
            <TabsTrigger value="bars">Bars</TabsTrigger>
            <TabsTrigger value="apartments">Apartments</TabsTrigger>
            <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
          </TabsList>

          {(["hotels", "restaurants", "bars", "apartments", "hospitals"] as ServiceType[]).map((type) => (
            <TabsContent key={type} value={type} className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold capitalize">{type}</h2>
                <Button onClick={() => handleAdd(type)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add {type.slice(0, -1)}
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {services[type].map((service) => (
                  <Card key={service.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          {getIcon(type)}
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(service, type)}>
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(service.id, type)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardDescription>{service.location}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
                      <p className="text-sm mt-2">Region: {service.region}</p>
                      <p className="text-sm">Rating: {service.rating || "N/A"}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {selectedService ? "Edit" : "Add"} {currentType.slice(0, -1)}
              </DialogTitle>
              <DialogDescription>
                Fill in the details below
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={formData.location || ""}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="region">Region *</Label>
                <Input
                  id="region"
                  value={formData.region || ""}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="rating">Rating (0-5)</Label>
                <Input
                  id="rating"
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.rating || ""}
                  onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input
                  id="image_url"
                  value={formData.image_url || ""}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact_phone">Contact Phone</Label>
                <Input
                  id="contact_phone"
                  value={formData.contact_phone || ""}
                  onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact_email">Contact Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={formData.contact_email || ""}
                  onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                />
              </div>

              {currentType === "restaurants" && (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="cuisine_type">Cuisine Type</Label>
                    <Input
                      id="cuisine_type"
                      value={formData.cuisine_type || ""}
                      onChange={(e) => setFormData({ ...formData, cuisine_type: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="opening_hours">Opening Hours</Label>
                    <Input
                      id="opening_hours"
                      value={formData.opening_hours || ""}
                      onChange={(e) => setFormData({ ...formData, opening_hours: e.target.value })}
                    />
                  </div>
                </>
              )}

              {currentType === "apartments" && (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="bedrooms">Bedrooms</Label>
                    <Input
                      id="bedrooms"
                      type="number"
                      value={formData.bedrooms || ""}
                      onChange={(e) => setFormData({ ...formData, bedrooms: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="price_per_night">Price per Night</Label>
                    <Input
                      id="price_per_night"
                      type="number"
                      value={formData.price_per_night || ""}
                      onChange={(e) => setFormData({ ...formData, price_per_night: parseFloat(e.target.value) })}
                    />
                  </div>
                </>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {selectedService ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default AdminManage;
