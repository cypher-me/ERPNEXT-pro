import { Button } from "@/components/ui/button";
import { Cloud, ShieldCheck, Users, HardDrive } from "lucide-react";
import cloudImage from "@/assets/cloud-illustration.png";

const factors = [
  { icon: Users, label: "Number of users" },
  { icon: HardDrive, label: "Data volume & storage" },
  { icon: Cloud, label: "Performance requirements" },
  { icon: ShieldCheck, label: "Backup & security needs" },
];

const CloudSection = () => {
  return (
    <section id="cloud" className="section-padding bg-background">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold tracking-wider uppercase text-accent mb-3">
              Cloud Hosting
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Cloud ERP Access
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Secure, scalable ERP hosting tailored to your organizational requirements. Access your system anywhere, anytime.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {factors.map((f) => (
                <div key={f.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <f.icon className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-sm font-medium text-foreground">{f.label}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-teal-dark">
              <a href="#contact">Request Cloud Quote</a>
            </Button>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <img
              src={cloudImage}
              alt="Cloud infrastructure illustration"
              className="w-full max-w-md animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CloudSection;
