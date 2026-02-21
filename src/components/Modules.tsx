import {
  Calculator,
  Users,
  Package,
  UserCheck,
  Factory,
  FolderKanban,
} from "lucide-react";

const modules = [
  {
    icon: Calculator,
    title: "Accounting",
    description: "Complete financial management with multi-currency support, automated invoicing, and real-time reporting.",
  },
  {
    icon: Users,
    title: "CRM",
    description: "Track leads, manage opportunities, and nurture customer relationships from a single dashboard.",
  },
  {
    icon: Package,
    title: "Inventory",
    description: "Real-time stock tracking, warehouse management, and automated reorder points across locations.",
  },
  {
    icon: UserCheck,
    title: "HR & Payroll",
    description: "Employee lifecycle management, payroll processing, leave tracking, and performance reviews.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Bill of materials, production planning, quality control, and shop floor operations management.",
  },
  {
    icon: FolderKanban,
    title: "Projects",
    description: "Task management, time tracking, Gantt charts, and resource allocation for project delivery.",
  },
];

const Modules = () => {
  return (
    <section id="solutions" className="section-padding bg-background">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold tracking-wider uppercase text-accent mb-3">
            Comprehensive Solutions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            ERPNext Modules for Organizations
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete suite of integrated modules designed to manage every aspect of your organization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <div
              key={mod.title}
              className="group relative bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border/50 opacity-0 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <mod.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{mod.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{mod.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Modules;
