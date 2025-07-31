import React from "react";

const Footer = () => (
  <footer style={{ background: "#fff", padding: "2rem 0", borderTop: "1px solid #eee" }}>
    <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 56, justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#181E4B", marginBottom: 9 }}>Jadoo<span style={{ color: "#F1A501" }}>.</span></div>
        <div style={{ color: "#5E6282", fontSize: 15, maxWidth: 220 }}>Book your trip in minute, get full control for much longer.</div>
      </div>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Company</div>
        <ul style={{ listStyle: "none", padding: 0, color: "#5E6282" }}>
          <li>About</li>
          <li>Careers</li>
          <li>Mobile</li>
        </ul>
      </div>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Contact</div>
        <ul style={{ listStyle: "none", padding: 0, color: "#5E6282" }}>
          <li>Help/FAQ</li>
          <li>Press</li>
          <li>Affiliates</li>
        </ul>
      </div>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>More</div>
        <ul style={{ listStyle: "none", padding: 0, color: "#5E6282" }}>
          <li>Airlinefees</li>
          <li>Airline</li>
          <li>Low fare tips</li>
        </ul>
      </div>
      <div>
        <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
          <a href="https://facebook.com" aria-label="Facebook" style={{ color: "#181E4B" }}>f</a>
          <a href="https://instagram.com" aria-label="Instagram" style={{ color: "#181E4B" }}>g</a>
          <a href="https://twitter.com" aria-label="Twitter" style={{ color: "#181E4B" }}>t</a>
        </div>
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg" alt="App Store" style={{ height: 32, marginRight: 8 }} />
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" style={{ height: 32 }} />
        </div>
      </div>
    </div>
    <div style={{ textAlign: "center", color: "#5E6282", marginTop: 32, fontSize: 14 }}>
      All rights reserved &copy; jadoo.co
    </div>
  </footer>
);

export default Footer;