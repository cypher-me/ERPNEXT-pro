import { Award, Wrench, ShieldCheck, HeadphonesIcon } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "ERPNext Expertise",
    description: "Deep implementation experience across diverse industries and institution types.",
  },
  {
    icon: Wrench,
    title: "Custom Integrations",
    description: "Tailored solutions that fit your workflows with seamless third-party integrations.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Focused",
    description: "Enterprise-grade security protocols with data encryption and access controls.",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description: "Dedicated technical support team available to help you maximize your ERP investment.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-hero">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold tracking-wider uppercase text-teal-light mb-3">
            Our Advantage
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Why Organizations Choose Us
          </h2>
          <p className="text-primary-foreground/60 text-lg">
            We deliver results-driven ERP solutions that transform how organizations operate.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="text-center p-6 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-300 opacity-0 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <r.icon className="h-6 w-6 text-teal-light" />
              </div>
              <h3 className="text-base font-semibold text-primary-foreground mb-2">{r.title}</h3>
              <p className="text-sm text-primary-foreground/60 leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
