import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import logoImg from '../assets/images/dhaara_logo.png';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Footer = () => {
  const { contactInfo } = useStore();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <img src={logoImg} alt="Dhaara" className="footer-logo" />
            <p style={{ opacity: .9, lineHeight: 1.6 }}>
              {contactInfo.tagline}. Empowering farmers with the best tools.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">FB</a>
              <a href="#" className="social-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-link" aria-label="YouTube">YT</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '.7rem' }}><Link to="/" style={{ color: '#fff', textDecoration: 'none', opacity: .85 }}>Home</Link></li>
              <li style={{ marginBottom: '.7rem' }}><Link to="/shop" style={{ color: '#fff', textDecoration: 'none', opacity: .85 }}>Shop Products</Link></li>
              <li style={{ marginBottom: '.7rem' }}><Link to="/rentals" style={{ color: '#fff', textDecoration: 'none', opacity: .85 }}>Machine Rentals</Link></li>
              <li style={{ marginBottom: '.7rem' }}><Link to="/contact" style={{ color: '#fff', textDecoration: 'none', opacity: .85 }}>Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              <li className="contact-item"><Phone size={18} /><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></li>
              <li className="contact-item"><MessageCircle size={18} /><a href={`https://wa.me/${contactInfo.whatsapp?.replace(/[^0-9]/g, '')}`}>WhatsApp</a></li>
              <li className="contact-item"><Mail size={18} /><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></li>
              <li className="contact-item"><MapPin size={18} /><span>{contactInfo.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
