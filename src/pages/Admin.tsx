import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Building2, 
  Hotel,
  UtensilsCrossed,
  Building,
  Cross,
  Wine,
  Settings,
  TrendingUp,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Admin = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalHotels: 0,
    totalRestaurants: 0,
    totalBars: 0,
    totalApartments: 0,
    totalHospitals: 0,
    totalServices: 0
  });
  const { toast } = useToast();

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
      await loadStats();
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const [hotels, restaurants, bars, apartments, hospitals] = await Promise.all([
        supabase.from("hotels").select("id", { count: "exact", head: true }),
        supabase.from("restaurants").select("id", { count: "exact", head: true }),
        supabase.from("bars").select("id", { count: "exact", head: true }),
        supabase.from("apartments").select("id", { count: "exact", head: true }),
        supabase.from("hospitals").select("id", { count: "exact", head: true })
      ]);

      setStats({
        totalHotels: hotels.count || 0,
        totalRestaurants: restaurants.count || 0,
        totalBars: bars.count || 0,
        totalApartments: apartments.count || 0,
        totalHospitals: hospitals.count || 0,
        totalServices: (hotels.count || 0) + (restaurants.count || 0) + (bars.count || 0) + (apartments.count || 0) + (hospitals.count || 0)
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-8 pb-20 md:pb-8">
          <div className="container mx-auto px-4 max-w-2xl">
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Admin Access Required</CardTitle>
                <CardDescription className="text-center">
                  You need admin privileges to access this dashboard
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
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  const maxCount = Math.max(stats.totalHotels, stats.totalRestaurants, stats.totalApartments, stats.totalHospitals, stats.totalBars);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-8 pb-20 md:pb-8">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </Button>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your Rwanda Stays platform</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Services</p>
                    <p className="text-2xl font-bold">{stats.totalServices}</p>
                  </div>
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Hotels</p>
                    <p className="text-2xl font-bold">{stats.totalHotels}</p>
                  </div>
                  <Hotel className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Restaurants</p>
                    <p className="text-2xl font-bold">{stats.totalRestaurants}</p>
                  </div>
                  <UtensilsCrossed className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Apartments</p>
                    <p className="text-2xl font-bold">{stats.totalApartments}</p>
                  </div>
                  <Building className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bars</p>
                    <p className="text-2xl font-bold">{stats.totalBars}</p>
                  </div>
                  <Wine className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Hospitals</p>
                    <p className="text-2xl font-bold">{stats.totalHospitals}</p>
                  </div>
                  <Cross className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="hover-lift cursor-pointer" onClick={() => navigate("/admin/manage")}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">Manage Services</h3>
                    <p className="text-sm text-muted-foreground">Add, edit, or delete services</p>
                  </div>
                  <Settings className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">Service Breakdown</h3>
                    <p className="text-sm text-muted-foreground">View service distribution</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">Platform Activity</h3>
                    <p className="text-sm text-muted-foreground">Monitor system usage</p>
                  </div>
                  <Activity className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Services Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Services by Category</span>
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Hotels", count: stats.totalHotels, color: "bg-primary" },
                  { name: "Restaurants", count: stats.totalRestaurants, color: "bg-accent" },
                  { name: "Apartments", count: stats.totalApartments, color: "bg-success" },
                  { name: "Hospitals", count: stats.totalHospitals, color: "bg-destructive" },
                  { name: "Bars", count: stats.totalBars, color: "bg-warning" },
                ].map((service) => {
                  const percentage = maxCount > 0 ? (service.count / maxCount) * 100 : 0;
                  
                  return (
                    <div key={service.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{service.name}</span>
                        <span className="text-muted-foreground">{service.count}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${service.color} transition-all`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Admin;
