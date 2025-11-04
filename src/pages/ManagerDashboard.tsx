import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  Calendar, 
  MessageSquare, 
  TrendingUp,
  Edit,
  Download,
  Eye,
  Check,
  X,
  Clock,
  Users,
  DollarSign,
  BarChart3
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ManagerDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for manager's assigned business
  const businessInfo = {
    name: "Kigali Serena Hotel",
    type: "Hotels",
    region: "North",
    rating: 4.8,
    status: "Active"
  };

  const stats = [
    { label: "Total Bookings", value: "127", icon: Calendar, change: "+12%", color: "text-blue-600" },
    { label: "This Month Revenue", value: "$8,420", icon: DollarSign, change: "+18%", color: "text-green-600" },
    { label: "Occupancy Rate", value: "78%", icon: TrendingUp, change: "+5%", color: "text-purple-600" },
    { label: "Unread Messages", value: "4", icon: MessageSquare, change: "-2", color: "text-orange-600" },
  ];

  const bookings = [
    { id: "BK001", customer: "John Doe", checkIn: "2024-01-20", checkOut: "2024-01-23", status: "confirmed", amount: "$360" },
    { id: "BK002", customer: "Jane Smith", checkIn: "2024-01-21", checkOut: "2024-01-24", status: "pending", amount: "$450" },
    { id: "BK003", customer: "Bob Wilson", checkIn: "2024-01-22", checkOut: "2024-01-25", status: "checked-in", amount: "$540" },
    { id: "BK004", customer: "Alice Brown", checkIn: "2024-01-18", checkOut: "2024-01-21", status: "completed", amount: "$270" },
    { id: "BK005", customer: "Mike Johnson", checkIn: "2024-01-19", checkOut: "2024-01-22", status: "cancelled", amount: "$0" },
  ];

  const messages = [
    { id: 1, customer: "John Doe", subject: "Special dietary requirements", time: "2 hours ago", status: "unread" },
    { id: 2, customer: "Jane Smith", subject: "Late check-in request", time: "5 hours ago", status: "replied" },
    { id: 3, customer: "Bob Wilson", subject: "Room upgrade inquiry", time: "1 day ago", status: "unread" },
    { id: 4, customer: "Alice Brown", subject: "Thank you for great service", time: "2 days ago", status: "replied" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "checked-in": return "bg-green-100 text-green-800";
      case "completed": return "bg-gray-100 text-gray-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed": return <Check className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "checked-in": return <Users className="h-4 w-4" />;
      case "completed": return <Check className="h-4 w-4" />;
      case "cancelled": return <X className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleStatusChange = (bookingId: string, newStatus: string) => {
    console.log(`Changing booking ${bookingId} to ${newStatus}`);
    // In a real app, this would call an API
  };

  const exportBookings = () => {
    // Simulate CSV export
    const csvContent = bookings.map(booking => 
      `${booking.id},${booking.customer},${booking.checkIn},${booking.checkOut},${booking.status},${booking.amount}`
    ).join('\n');
    
    const blob = new Blob([`ID,Customer,Check In,Check Out,Status,Amount\n${csvContent}`], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bookings.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-8 pb-20 md:pb-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </Button>

          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Manager Dashboard</h1>
                <p className="text-muted-foreground">
                  Managing: <span className="font-medium text-foreground">{businessInfo.name}</span> • {businessInfo.region} Region
                </p>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {businessInfo.status}
              </Badge>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </p>
                    </div>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
              <TabsTrigger value="listing">Edit Listing</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Bookings */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Recent Bookings</CardTitle>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab("bookings")}>
                      View All
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {bookings.slice(0, 3).map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between py-2 border-b last:border-0">
                          <div>
                            <p className="font-medium text-sm">{booking.customer}</p>
                            <p className="text-xs text-muted-foreground">
                              {booking.checkIn} to {booking.checkOut}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{booking.amount}</span>
                            <Badge className={`text-xs ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Analytics Chart Placeholder */}
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                      <div className="text-center">
                        <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Revenue chart would be displayed here</p>
                        <p className="text-xs text-muted-foreground mt-1">Mock data: 30-day revenue trend</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>All Bookings</CardTitle>
                  <Button variant="outline" size="sm" onClick={exportBookings}>
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg ${getStatusColor(booking.status).replace('text-', 'bg-').replace('-800', '-200')}`}>
                            {getStatusIcon(booking.status)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{booking.id}</span>
                              <Badge className={`text-xs ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{booking.customer}</p>
                            <p className="text-xs text-muted-foreground">
                              {booking.checkIn} to {booking.checkOut}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <span className="font-medium">{booking.amount}</span>
                          <div className="flex gap-2">
                            {booking.status === "pending" && (
                              <>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="text-green-600 border-green-600 hover:bg-green-50"
                                  onClick={() => handleStatusChange(booking.id, "confirmed")}
                                >
                                  <Check className="h-3 w-3 mr-1" />
                                  Confirm
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="text-red-600 border-red-600 hover:bg-red-50"
                                  onClick={() => handleStatusChange(booking.id, "cancelled")}
                                >
                                  <X className="h-3 w-3 mr-1" />
                                  Cancel
                                </Button>
                              </>
                            )}
                            {booking.status === "confirmed" && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="text-blue-600 border-blue-600 hover:bg-blue-50"
                                onClick={() => handleStatusChange(booking.id, "checked-in")}
                              >
                                <Users className="h-3 w-3 mr-1" />
                                Check-in
                              </Button>
                            )}
                            {booking.status === "checked-in" && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="text-purple-600 border-purple-600 hover:bg-purple-50"
                                onClick={() => handleStatusChange(booking.id, "completed")}
                              >
                                <Check className="h-3 w-3 mr-1" />
                                Complete
                              </Button>
                            )}
                            <Button size="sm" variant="ghost">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Messages Tab */}
            <TabsContent value="messages">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="flex items-start justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{message.customer}</span>
                            {message.status === "unread" && (
                              <Badge variant="destructive" className="text-xs">New</Badge>
                            )}
                          </div>
                          <p className="text-sm mb-2">{message.subject}</p>
                          <p className="text-xs text-muted-foreground">{message.time}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Reply
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Edit Listing Tab */}
            <TabsContent value="listing">
              <Card>
                <CardHeader>
                  <CardTitle>Edit Business Listing</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Update your business information, photos, and amenities
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Business Name</label>
                      <Input defaultValue={businessInfo.name} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Region</label>
                      <Input defaultValue={businessInfo.region} disabled />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <Textarea 
                      rows={4}
                      defaultValue="Luxury hotel in the heart of Kigali with modern amenities and excellent service."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Contact Phone</label>
                      <Input defaultValue="+250 788 123 456" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Contact Email</label>
                      <Input defaultValue="info@kigaliserena.com" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Amenities</label>
                    <Textarea 
                      rows={3}
                      defaultValue="Free WiFi, Swimming Pool, Restaurant, Gym, Spa, Conference Rooms, Parking"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button className="bg-gradient-accent hover:opacity-90">
                      <Edit className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
      <BottomNav />
    </div>
  );
}