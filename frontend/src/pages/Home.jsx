import React, { useEffect } from 'react';
import { Phone, MapPin, Instagram, Wine, Utensils, Coffee } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import '../styles/Home.css';

const Home = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Fade-in animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-scroll').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const menuData = {
    cocktails: [
      { name: 'Purple Haze Martini', price: '$15' },
      { name: 'Midnight Manhattan', price: '$14' },
      { name: 'Urban Sunset', price: '$16' }
    ],
    mocktails: [
      { name: 'Virgin Mojito Supreme', price: '$9' },
      { name: 'Berry Bliss', price: '$8' },
      { name: 'Citrus Sparkler', price: '$8' }
    ],
    starters: [
      { name: 'Truffle Fries', price: '$12' },
      { name: 'Crispy Calamari', price: '$14' },
      { name: 'Artisan Cheese Board', price: '$18' }
    ]
  };

  const galleryImages = [
    'https://images.pexels.com/photos/7299452/pexels-photo-7299452.jpeg',
    'https://images.pexels.com/photos/4255491/pexels-photo-4255491.jpeg',
    'https://images.unsplash.com/photo-1570598912132-0ba1dc952b7d',
    'https://images.unsplash.com/photo-1609951651556-5334e2706168',
    'https://images.pexels.com/photos/2789328/pexels-photo-2789328.jpeg',
    'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg'
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title fade-in-scroll">Urban Nights</h1>
          <p className="hero-subtitle fade-in-scroll">Bar & Kitchen</p>
          <p className="hero-tagline fade-in-scroll">Where drinks meet the vibe</p>
          <div className="hero-buttons fade-in-scroll">
            <Button className="cta-button cta-button-primary">
              <Phone className="button-icon" />
              Call Now
            </Button>
            <Button className="cta-button cta-button-secondary">
              <MapPin className="button-icon" />
              Get Directions
            </Button>
          </div>
        </div>
        <div className="scroll-indicator">Scroll to explore</div>
      </section>

      {/* About Section */}
      <section className="about-section section-padding fade-in-scroll" id="about">
        <div className="container">
          <Card className="about-card">
            <CardContent className="about-content">
              <h2 className="section-title">Experience the Night</h2>
              <p className="about-text">
                Step into Urban Nights, where the city's pulse meets refined indulgence. 
                Our handcrafted cocktails are an art form, each drink meticulously prepared 
                by our expert mixologists. From the warm amber glow of our intimate seating 
                to the vibrant energy of our bar, we've created a sanctuary for those who 
                appreciate the finer things in nightlife.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className="menu-section section-padding fade-in-scroll" id="menu">
        <div className="container">
          <h2 className="section-title text-center">Our Signature Selections</h2>
          <div className="menu-grid">
            {/* Cocktails */}
            <Card className="menu-card">
              <CardContent className="menu-card-content">
                <div className="menu-icon-wrapper">
                  <Wine className="menu-icon" />
                </div>
                <h3 className="menu-card-title">Cocktails</h3>
                <div className="menu-items">
                  {menuData.cocktails.map((item, index) => (
                    <div key={index} className="menu-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mocktails */}
            <Card className="menu-card">
              <CardContent className="menu-card-content">
                <div className="menu-icon-wrapper">
                  <Coffee className="menu-icon" />
                </div>
                <h3 className="menu-card-title">Mocktails</h3>
                <div className="menu-items">
                  {menuData.mocktails.map((item, index) => (
                    <div key={index} className="menu-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Starters */}
            <Card className="menu-card">
              <CardContent className="menu-card-content">
                <div className="menu-icon-wrapper">
                  <Utensils className="menu-icon" />
                </div>
                <h3 className="menu-card-title">Starters</h3>
                <div className="menu-items">
                  {menuData.starters.map((item, index) => (
                    <div key={index} className="menu-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section section-padding fade-in-scroll" id="gallery">
        <div className="container">
          <h2 className="section-title text-center">The Ambience</h2>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`Urban Nights ambience ${index + 1}`} className="gallery-image" />
                <div className="gallery-overlay"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="contact-section section-padding fade-in-scroll" id="contact">
        <div className="container">
          <h2 className="section-title text-center">Visit Us</h2>
          <div className="contact-grid">
            <Card className="contact-card">
              <CardContent className="contact-content">
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74117797932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="350"
                    style={{ border: 0, borderRadius: '0.5rem' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Urban Nights Location"
                  ></iframe>
                </div>
              </CardContent>
            </Card>

            <Card className="contact-card">
              <CardContent className="contact-info-content">
                <div className="contact-info-item">
                  <Phone className="contact-icon" />
                  <div>
                    <h4 className="contact-label">Phone</h4>
                    <p className="contact-value">(555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <h4 className="contact-label">Address</h4>
                    <p className="contact-value">123 Downtown Ave, Metro City</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <Instagram className="contact-icon" />
                  <div>
                    <h4 className="contact-label">Follow Us</h4>
                    <p className="contact-value">@urbannights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-title">Restaurant Website Demo – Sample Design</p>
          <p className="footer-note">This website is a concept created for demonstration purposes.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;