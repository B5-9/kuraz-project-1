import React from "react";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    title: "Rome, Italy",
    price: "$5,42k",
    days: "10 Days Trip"
  },
  {
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    title: "London, UK",
    price: "$4.2k",
    days: "12 Days Trip"
  },
  {
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=80",
    title: "Full Europe",
    price: "$15k",
    days: "28 Days Trip"
  }
];

const DestinationsSection = () => (
  <section style={{ background: "#fff", padding: "3rem 0" }}>
    <div className="container">
      <div style={{ color: "#5E6282", fontWeight: 700, fontSize: 24, marginBottom: 12 }}>Top Selling</div>
      <h2 style={{ fontWeight: 700, fontSize: 32, marginBottom: 32, color: "#181E4B" }}>
        Top Destinations
      </h2>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {destinations.map((dest) => (
          <div key={dest.title} style={{ background: "#fff", borderRadius: 16, boxShadow: "0 6px 32px rgba(0,0,0,0.05)", width: 260 }}>
            <img src={dest.image} alt={dest.title} style={{ width: "100%", height: 170, objectFit: "cover", borderTopLeftRadius: 16, borderTopRightRadius: 16 }} />
            <div style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 18, color: "#181E4B" }}>{dest.title}</div>
              <div style={{ color: "#F1A501", fontWeight: 600, fontSize: 16 }}>{dest.price}</div>
              <div style={{ color: "#5E6282", fontSize: 14, marginTop: 8 }}>
                <span style={{ marginRight: 6 }}>✈️</span>
                {dest.days}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DestinationsSection;