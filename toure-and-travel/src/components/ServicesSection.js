import React from "react";

const services = [
  {
    icon: "🌤️",
    title: "Calculated Weather",
    description: "Built Wicket longer admire do barton vanity itself do in it."
  },
  {
    icon: "✈️",
    title: "Best Flights",
    description: "Engrossed listening. Park gate sell they west hard for the."
  },
  {
    icon: "🎤",
    title: "Local Events",
    description: "Barton vanity itself do in it. Prefer to men it engrossed listening."
  },
  {
    icon: "⚙️",
    title: "Customization",
    description: "We deliver outsourced aviation services for military customers"
  }
];

const ServicesSection = () => (
  <section style={{ background: "#fff", padding: "3rem 0" }}>
    <div className="container">
      <div style={{ marginBottom: 24, color: "#5E6282", fontWeight: 600, letterSpacing: 2 }}>
        CATEGORY
      </div>
      <h2 style={{ fontWeight: 700, fontSize: 32, marginBottom: 32, color: "#181E4B" }}>
        We Offer Best Services
      </h2>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {services.map((service) => (
          <div key={service.title} style={{ background: "#fff", borderRadius: 16, padding: 24, minWidth: 220, boxShadow: "0 6px 32px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 36, marginBottom: 16 }}>{service.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 18, color: "#181E4B", marginBottom: 8 }}>{service.title}</div>
            <div style={{ color: "#5E6282", fontSize: 15 }}>{service.description}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;