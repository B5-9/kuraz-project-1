import React from "react";

const SubscribeSection = () => (
  <section style={{ background: "#F3F5F9", padding: "3rem 0", borderRadius: 28, margin: "3rem 0" }}>
    <div className="container" style={{ textAlign: "center" }}>
      <h3 style={{ fontWeight: 700, fontSize: 22, color: "#181E4B", marginBottom: 18 }}>
        Subscribe to get information, latest news and other<br />interesting offers about Jadoo
      </h3>
      <form style={{ display: "inline-flex", gap: 12, marginTop: 16, background: "#fff", padding: 8, borderRadius: 12 }}>
        <input
          type="email"
          placeholder="Your email"
          style={{ padding: 12, border: "none", borderRadius: 8, minWidth: 220, outline: "none" }}
        />
        <button
          type="submit"
          style={{ background: "#FF7152", color: "#fff", border: "none", borderRadius: 8, padding: "12px 32px", fontWeight: 600, fontSize: 16 }}
        >
          Subscribe
        </button>
      </form>
    </div>
  </section>
);

export default SubscribeSection;