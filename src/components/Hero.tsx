import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-dashboard.png";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-hero">
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container-max section-padding relative z-10 pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/30 bg-teal/10 text-teal-light text-xs font-medium animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-light animate-pulse" />
              Trusted by 500+ Organizations
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-primary-foreground animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Unified ERP Platform for{" "}
              <span className="text-gradient-accent">Modern Organizations</span>
            </h1>

            <p className="text-lg text-primary-foreground/70 max-w-xl leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Streamline finance, CRM, HR, inventory, and operations in one integrated system — built for companies, schools, NGOs, and institutions.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-teal-dark text-base px-8 h-12">
                <a href="#contact">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8 h-12">
                <a href="#solutions">View Modules</a>
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={heroImage}
                alt="ERPNext Dashboard Preview"
                className="w-full h-auto animate-float"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-xl bg-accent/20 blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 rounded-xl bg-teal-light/10 blur-3xl" />
          </div>
        </div>

        <div className="flex justify-center mt-16 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <a href="#solutions" className="text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">
            <ChevronDown className="h-6 w-6 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
