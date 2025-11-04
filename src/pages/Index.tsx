import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pb-20 md:pb-0">
        <Hero />
        <ServiceCards />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Index;
