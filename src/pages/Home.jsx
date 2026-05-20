import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ChevronRight, Sprout, Droplet, Leaf, Calendar, Clock, Tractor, Shield, Truck, Headphones } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import BlurText from '../components/BlurText';
import FadeContent from '../components/FadeContent';

import treeClimberImg from '../assets/images/tree_climber.png';
import sprayerImg from '../assets/images/htp_sprayer.png';
import chainSawImg from '../assets/images/chain_saw.png';
import dehuskerImg from '../assets/images/arecanut_dehusker.png';

const Home = () => {
  const { marketPrices, contactInfo } = useStore();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

  const getIcon = (name) => {
    if (name.includes('Arecanut') || name.includes('ಅಡಿಕೆ')) return <Sprout size={22} />;
    if (name.includes('Coconut') || name.includes('ತೆಂಗು')) return <Droplet size={22} />;
    return <Leaf size={22} />;
  };

  const featured = [
    { name: 'Tree Climber', price: '₹800/day', img: treeClimberImg },
    { name: 'HTP Sprayer', price: '₹600/day', img: sprayerImg },
    { name: 'Chain Saw', price: '₹450/day', img: chainSawImg },
    { name: 'Arecanut Dehusker', price: '₹700/day', img: dehuskerImg },
  ];

  const scrollToSoilTest = (e) => {
    e.preventDefault();
    const element = document.getElementById('soil-test-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container">
          <div className="hero-content">
            <BlurText text="The Trusted Partner for Growers" className="hero-title" delay={0.06} animateBy="words" direction="bottom"
              style={{ fontSize: '3.5rem', fontWeight: 800, color: '#fff', lineHeight: 1.1, marginBottom: '1.25rem' }} />
            <p className="hero-subtitle">Premium agricultural machinery rentals, farm supplies, and expert soil testing — everything your farm needs under one roof.</p>
            <div className="hero-actions">
              <Link to="/rentals" className="btn-primary" style={{ padding: '.9rem 2rem', fontSize: '1.05rem' }}>
                <Tractor size={20} /> Rent Machines
              </Link>
              <Link to="/shop" className="btn-outline" style={{ padding: '.9rem 2rem', fontSize: '1.05rem', borderColor: '#fff', color: '#fff' }}>
                <ShoppingBag size={20} /> Buy Products
              </Link>
              <a href="#soil-test" onClick={scrollToSoilTest} className="btn-outline" style={{ padding: '.9rem 2rem', fontSize: '1.05rem', borderColor: 'var(--secondary)', color: 'var(--secondary)', background: 'rgba(255,255,255,0.08)' }}>
                <Sprout size={20} /> Book Soil Test
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section style={{ background: '#fff', position: 'relative', zIndex: 10, marginTop: -60, borderRadius: '24px 24px 0 0', boxShadow: '0 -8px 30px rgba(0,0,0,.04)' }}>
        <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Shield size={28} />, title: 'Quality Assured', desc: 'Genuine parts & certified equipment' },
              { icon: <Truck size={28} />, title: 'Farm Delivery', desc: 'We deliver directly to your farm' },
              { icon: <Tractor size={28} />, title: 'Daily Rentals', desc: '8 machine categories available' },
              { icon: <Headphones size={28} />, title: 'Expert Support', desc: 'On-call assistance & soil testing' },
            ].map((v, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div className="market-icon-wrapper" style={{ width: 48, height: 48, flexShrink: 0 }}>{v.icon}</div>
                <div><h4 style={{ fontSize: '1rem', marginBottom: 4 }}>{v.title}</h4><p style={{ fontSize: '.85rem', color: 'var(--text-light)', margin: 0 }}>{v.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Prices */}
      <FadeContent blur duration={500}>
        <section style={{ padding: '3.5rem 0', background: '#fff' }}>
          <div className="container">
            <div className="market-header">
              <div>
                <h2>Live Market Prices</h2>
                <p style={{ color: 'var(--text-light)', fontSize: '.9rem' }}>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <div className="live-indicator"><div className="live-dot" />Live</div>
            </div>
            <div className="market-grid">
              {marketPrices.map(item => (
                <div key={item.id} className="market-card">
                  <div className="market-item-info">
                    <div className="market-icon-wrapper">{getIcon(item.name)}</div>
                    <div className="market-item-name">{item.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="price-value">₹{item.price.toLocaleString()}/{item.unit}</div>
                    <div className={`price-trend trend-${item.trend}`}>{item.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeContent>

      {/* Featured Machines */}
      <FadeContent blur duration={500}>
        <section style={{ padding: '4rem 0', background: 'var(--bg)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: 0 }}>Popular Machines</h2>
              <Link to="/rentals" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all 8 <ChevronRight size={18} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {featured.map((m, i) => (
                <Link to="/rentals" key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="product-card" style={{ cursor: 'pointer' }}>
                    <div style={{ height: 160, background: '#f7f9f7', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      <img src={m.img} alt={m.name} style={{ height: '85%', objectFit: 'contain' }} />
                    </div>
                    <div className="product-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: '.95rem', margin: 0 }}>{m.name}</h4>
                      <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '.9rem' }}>{m.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeContent>

      {/* Soil Test Booking */}
      <FadeContent blur duration={600}>
        <section id="soil-test-section" style={{ padding: '4rem 0', background: '#fff' }}>
          <div className="container appointment-container">
            <div>
              <h2>Book a Soil Test</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                Get comprehensive soil analysis with personalized crop recommendations from our agricultural experts.
              </p>
              {['Comprehensive nutrient analysis', 'pH & moisture testing', 'Expert consultation included', 'Report within 48 hours'].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '.65rem', fontSize: '.95rem' }}>
                  <div className="market-icon-wrapper" style={{ width: 26, height: 26, fontSize: '.75rem', borderRadius: 6 }}>✓</div> {t}
                </div>
              ))}
            </div>
            <div className="booking-card">
              <h3 style={{ marginBottom: '1.25rem', fontSize: '1.25rem' }}>Schedule Appointment</h3>
              <form onSubmit={e => { e.preventDefault(); selectedDate && selectedTime ? alert(`Soil test booked for ${selectedDate} at ${selectedTime}!`) : alert('Pick date & time.'); }}>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label className="input-label"><Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Date</label>
                  <input type="date" className="input-field" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} required />
                </div>
                <label className="input-label"><Clock size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Time Slot</label>
                <div className="time-slots">
                  {timeSlots.map((t, i) => (
                    <div key={i} className={`time-slot ${selectedTime === t ? 'selected' : ''}`} onClick={() => setSelectedTime(t)}>{t}</div>
                  ))}
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Book Appointment</button>
              </form>
            </div>
          </div>
        </section>
      </FadeContent>
    </div>
  );
};

export default Home;
