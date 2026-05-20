import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Contact = () => {
  const { contactInfo } = useStore();
  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: 900 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2>Contact Us</h2>
          <p className="section-subtitle">We'd love to hear from you. Reach out via any channel below.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { icon: <Phone size={28} />, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
            { icon: <MessageCircle size={28} />, label: 'WhatsApp', value: contactInfo.whatsapp, href: `https://wa.me/${contactInfo.whatsapp?.replace(/[^0-9]/g, '')}` },
            { icon: <Mail size={28} />, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
            { icon: <MapPin size={28} />, label: 'Address', value: contactInfo.address },
          ].map((c, i) => (
            <div key={i} className="booking-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
              <div className="market-icon-wrapper" style={{ width: 56, height: 56, margin: '0 auto 1rem', borderRadius: '50%' }}>{c.icon}</div>
              <h4 style={{ marginBottom: '.5rem' }}>{c.label}</h4>
              {c.href ? <a href={c.href} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>{c.value}</a> : <span style={{ color: 'var(--text-light)' }}>{c.value}</span>}
            </div>
          ))}
        </div>

        <div className="booking-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--accent)', border: 'none' }}>
          <Clock size={24} color="var(--primary)" />
          <div>
            <strong>Business Hours:</strong> Mon – Sat, 9:00 AM – 6:00 PM IST
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
