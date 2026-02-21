import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Modules from "@/components/Modules";
import Pricing from "@/components/Pricing";
import CloudSection from "@/components/CloudSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Modules />
      <Pricing />
      <CloudSection />
      <WhyChooseUs />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
