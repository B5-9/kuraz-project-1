import React from "react";

const testimonials = [
  {
    name: "Mike taylor",
    location: "Lahore, Pakistan",
    text: "On the Windows talking painted pasture yet its express parties use. Sure last upon he some as knew next. Of believed or diverted no.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Chris Thomas",
    location: "CEO of Red Button",
    text: "",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg"
  }
];

const TestimonialsSection = () => (
  <section style={{ background: "#fff", padding: "3rem 0" }}>
    <div className="container">
      <div style={{ color: "#5E6282", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>TESTIMONIALS</div>
      <h2 style={{ fontWeight: 700, fontSize: 32, marginBottom: 32, color: "#181E4B" }}>
        What People Say<br />About Us.
      </h2>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 6px 32px rgba(0,0,0,0.06)", padding: 24, maxWidth: 400 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <img src={testimonials[0].avatar} alt={testimonials[0].name} style={{ width: 48, height: 48, borderRadius: "50%" }} />
            <div>
              <div style={{ fontWeight: 600 }}>{testimonials[0].name}</div>
              <div style={{ color: "#5E6282", fontSize: 14 }}>{testimonials[0].location}</div>
            </div>
          </div>
          <div style={{ color: "#5E6282", fontSize: 15 }}>{testimonials[0].text}</div>
        </div>
        {/* Add more testimonials if desired */}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;