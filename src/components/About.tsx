const About = () => {
  return (
    <section id="about" className="section-padding bg-muted/50">
      <div className="container-max">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-wider uppercase text-accent mb-3">
            About Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Driving Digital Transformation
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            With years of experience in ERP implementation, we have helped companies, educational institutions, NGOs, and government organizations streamline their operations. Our team specializes in deploying and customizing ERPNext to meet the unique needs of each organization we serve.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We believe that powerful enterprise software should be accessible to organizations of every size. Our mission is to bridge the gap between complex business processes and elegant digital solutions, enabling our clients to focus on what matters most — their mission.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-12">
            {[
              { value: "500+", label: "Organizations Served" },
              { value: "6+", label: "Years Experience" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="p-4">
                <p className="text-3xl font-extrabold text-accent mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
