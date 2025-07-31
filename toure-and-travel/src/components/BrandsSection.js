import React from "react";

const brands = [
  { name: "axon", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Axon_logo.png" },
  { name: "Jetstar", logo: "https://upload.wikimedia.org/wikipedia/commons/5/54/Jetstar_logo.png" },
  { name: "Expedia", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Expedia_Logo.svg" },
  { name: "Qantas", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Qantas_Airways_logo.svg" },
  { name: "Alitalia", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Alitalia_Logo.svg" }
];

const BrandsSection = () => (
  <section style={{ background: "#fff", padding: "2rem 0" }}>
    <div className="container" style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
      {brands.map((b) => (
        <img key={b.name} src={b.logo} alt={b.name} style={{ height: 32, objectFit: "contain", filter: "grayscale(1)" }} />
      ))}
    </div>
  </section>
);

export default BrandsSection;