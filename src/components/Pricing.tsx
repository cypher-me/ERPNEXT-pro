import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const included = [
  "Installation & deployment",
  "Initial configuration",
  "Basic customization",
  "User setup & training",
  "30-day post-launch support",
];

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding bg-muted/50">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold tracking-wider uppercase text-accent mb-3">
            Transparent Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            ERPNext Implementation Pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Straightforward pricing with no hidden costs. Scale at your own pace.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Base Module */}
          <div className="bg-card rounded-xl p-8 shadow-card border border-border/50 flex flex-col">
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">Starter</p>
            <h3 className="text-2xl font-bold text-foreground mb-1">Base Module</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Get started with your first ERPNext module fully installed and configured.
            </p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-foreground">KES 30,000</span>
              <span className="text-muted-foreground text-sm ml-1">/ module</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-navy-light w-full">
              <a href="#contact">Get Started</a>
            </Button>
          </div>

          {/* Additional Modules */}
          <div className="relative bg-card rounded-xl p-8 shadow-elevated border-2 border-accent flex flex-col">
            <div className="absolute -top-3 right-6 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
              Best Value
            </div>
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">Growth</p>
            <h3 className="text-2xl font-bold text-foreground mb-1">Additional Modules</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Expand your ERP system with each additional module at a discounted rate.
            </p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-foreground">KES 17,000</span>
              <span className="text-muted-foreground text-sm ml-1">/ each module</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-teal-dark w-full">
              <a href="#contact">Request Detailed Quote</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
