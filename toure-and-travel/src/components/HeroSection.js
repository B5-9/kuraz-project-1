import React from "react";

const HeroSection = () => {
  return (
    <section style={{ background: '#fefcfb', minHeight: '100vh', padding: 0 }}>
      {/* Navigation Bar */}
      <nav
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '2rem 4rem 1.5rem 4rem',
          background: 'transparent',
        }}
      >
        {/* Logo */}
        <div style={{ fontWeight: 'bold', fontSize: '2rem', color: '#181E4B', letterSpacing: '2px' }}>
          Jad<span style={{ color: '#F1A501' }}>oo</span>
        </div>
        {/* Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.2rem' }}>
         {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" style={{ textDecoration: 'none', color: '#212832', fontWeight: 500, fontSize: '1.08rem' }}>
            Destinations
          </a>
         {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" style={{ textDecoration: 'none', color: '#212832', fontWeight: 500, fontSize: '1.08rem' }}>
            Hotels
          </a>
         {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" style={{ textDecoration: 'none', color: '#212832', fontWeight: 500, fontSize: '1.08rem' }}>
            Flights
          </a>
         {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" style={{ textDecoration: 'none', color: '#212832', fontWeight: 500, fontSize: '1.08rem' }}>
            Bookings
          </a>
         {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a href="#" style={{ textDecoration: 'none', color: '#212832', fontWeight: 500, fontSize: '1.08rem' }}>
            Login
          </a>
          <button
            style={{
              background: 'none',
              border: '1.5px solid #212832',
              borderRadius: '8px',
              padding: '0.5rem 1.7rem',
              color: '#181E4B',
              fontWeight: 600,
              fontSize: '1rem',
              marginLeft: '0.5rem',
              cursor: 'pointer',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            Sign up
          </button>
          <div style={{ marginLeft: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
            <span style={{ color: '#212832', fontWeight: 500 }}>EN</span>
            <svg width="14" height="14" fill="#212832" viewBox="0 0 20 20">
              <path d="M6 8l4 4 4-4" stroke="#212832" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '2rem 4rem',
        }}
      >
        {/* Left Content */}
        <div style={{ flex: '1', maxWidth: '540px' }}>
          <div style={{ color: '#DF6951', fontWeight: 'bold', marginBottom: '1.5rem', letterSpacing: '.1em', fontSize: '1rem' }}>
            BEST DESTINATIONS AROUND THE WORLD
          </div>
          <h1
            style={{
              fontSize: '3rem',
              lineHeight: '1.1',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#181E4B',
            }}
          >
            Travel, enjoy
            <span style={{ display: 'block', textDecoration: 'underline wavy #DF6951', textUnderlineOffset: 5 }}>
              and live a new
            </span>
            and full life
          </h1>
          <p style={{ color: '#5E6282', fontSize: '1rem', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button
              style={{
                background: '#F1A501',
                color: '#fff',
                border: 'none',
                padding: '0.9rem 2.5rem',
                borderRadius: '10px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(241, 165, 1, 0.2)',
              }}
            >
              Find out more
            </button>
            <button
              style={{
                background: 'none',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                fontSize: '1rem',
                color: '#686D77',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: '#DF6951',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  marginRight: '0.9rem',
                  fontSize: '1.3rem',
                }}
              >
                ▶
              </span>
              Play Demo
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div style={{ flex: '1', position: 'relative', minWidth: '340px', display: 'flex', justifyContent: 'center' }}>
          {/* Main Image */}
          <img
            src="https://previews.123rf.com/images/paffy/paffy1303/paffy130300032/18303476-full-body-portrait-of-young-business-woman-sitting-on-her-black-travel-bag-and-holding-the-tickets.jpg"
            alt="Traveler "
            className="w-full max-w-md h-auto object-contain mx-auto z-10 relative"
            style={{
              width: '390px',
              maxWidth: '100%',
              borderRadius: '0 0 32px 32px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
            }}
          />
          {/* Decorative Airplanes */}
          <img
            src="https://img.icons8.com/ios-filled/50/0081C9/airplane-take-off.png"
            alt=""
            style={{
              position: 'absolute',
              left: '5%',
              top: '8%',
              width: '55px',
              opacity: 0.8,
              transform: 'rotate(-10deg)',
            }}
          />
          <img
            src="https://img.icons8.com/ios-filled/50/5E6282/airplane-take-off.png"
            alt=""
            style={{
              position: 'absolute',
              right: '8%',
              top: '22%',
              width: '48px',
              opacity: 0.7,
              transform: 'rotate(6deg)',
            }}
          />
          {/* Decorative background shape */}
          <div
            
            style={{
              position: 'absolute',
              right: '-100px',
              top: '-60px',
              width: '400px',
              height: '400px',
              background: '#FFF1DA',
              borderRadius: '50%',
              zIndex: -2,
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
