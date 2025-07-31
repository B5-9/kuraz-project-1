import React from "react";

const steps = [
  {
    color: "#F1A501",
    icon: "📍",
    title: "Choose Destination",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
  },
  {
    color: "#DF6951",
    icon: "💳",
    title: "Make Payment",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
  },
  {
    color: "#006380",
    icon: "✈️",
    title: "Reach Airport on Selected Date",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
  }
];

const StepsSection = () => (
  <section style={{ background: "#fff", padding: "3rem 0" }}>
    <div className="container" style={{ display: "flex", gap: 40, flexWrap: "wrap", alignItems: "center" }}>
      <div>
        <div style={{ color: "#5E6282", fontWeight: 600, marginBottom: 8 }}>Easy and Fast</div>
        <h2 style={{ fontWeight: 700, fontSize: 32, marginBottom: 32, color: "#181E4B" }}>
          Book Your Next Trip<br />In 3 Easy Steps
        </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {steps.map((step, idx) => (
            <li key={step.title} style={{ display: "flex", alignItems: "flex-start", gap: 18, marginBottom: 24 }}>
              <span style={{ fontSize: 28, background: step.color, borderRadius: 12, color: "#fff", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{step.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 18, color: "#181E4B" }}>{step.title}</div>
                <div style={{ color: "#5E6282", fontSize: 15 }}>{step.description}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {/* Mock Trip Card */}
        <div style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 6px 32px rgba(0,0,0,0.08)",
          padding: 16,
          width: 290,
          marginBottom: 16
        }}>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
            alt="Trip to Greece"
            style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12 }}
          />
          <div style={{ fontWeight: 600, fontSize: 17, color: "#181E4B", marginTop: 12 }}>Trip To Greece</div>
          <div style={{ color: "#5E6282", fontSize: 13, marginTop: 4 }}>14-29 June | by Robbin k</div>
          <div style={{ color: "#5E6282", fontSize: 13, marginTop: 4 }}>24 people going</div>
          <div style={{ marginTop: 12, background: "#F1A50111", borderRadius: 8, padding: 8, fontSize: 14 }}>
            <span style={{ color: "#DF6951" }}>Ongoing</span> &nbsp;|&nbsp; <strong>Trip to rome</strong> <span style={{ color: "#F1A501" }}>40% completed</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default StepsSection;