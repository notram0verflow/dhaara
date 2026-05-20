import React, { useState } from 'react';
import { Calendar, CheckCircle, User, Phone, MapPin, ArrowLeft, ChevronRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import FadeContent from '../components/FadeContent';

import treeClimberImg from '../assets/images/tree_climber.png';
import weedCutterImg from '../assets/images/weed_cutter.png';
import sprayerImg from '../assets/images/htp_sprayer.png';
import loadCartImg from '../assets/images/load_cart.png';
import pepperPeelerImg from '../assets/images/pepper_peeler.png';
import loadCarrierImg from '../assets/images/load_carrier.png';
import chainSawImg from '../assets/images/chain_saw.png';
import dehuskerImg from '../assets/images/arecanut_dehusker.png';

const MACHINES = [
  { id: 201, name: 'Tree Climber', desc: 'Mechanical coconut & palm tree climbing device. Safe, efficient harvesting without manual climbing.', rentPrice: 800, img: treeClimberImg, specs: ['Fits 8-14 inch trunks', 'Petrol engine', '15m max height'] },
  { id: 202, name: 'Weed Cutter', desc: 'Heavy-duty brush cutter for clearing weeds, grass, and undergrowth across plantations.', rentPrice: 350, img: weedCutterImg, specs: ['42cc engine', '2-stroke', 'Includes blades & line'] },
  { id: 203, name: 'HTP Sprayer', desc: 'High-pressure power sprayer with 100L tank for pesticide and fertilizer application.', rentPrice: 600, img: sprayerImg, specs: ['100L tank', '6.5 HP pump', '50m hose reel'] },
  { id: 204, name: 'Moto Cart', desc: 'Motorized farm transport cart for moving harvested produce and heavy materials.', rentPrice: 1200, img: loadCartImg, specs: ['350kg capacity', '4-wheel drive', 'Hydraulic tipping'] },
  { id: 205, name: 'Pepper Peeling Machine', desc: 'Industrial stainless-steel drum peeler for processing large batches of pepper.', rentPrice: 900, img: pepperPeelerImg, specs: ['500kg/hr capacity', '3 HP motor', 'Food-grade steel'] },
  { id: 206, name: 'Load Carrier', desc: 'Three-wheeler cargo vehicle for transporting produce from farm to market.', rentPrice: 1500, img: loadCarrierImg, specs: ['750kg payload', 'Diesel engine', 'Road registered'] },
  { id: 207, name: 'Chain Saw', desc: 'Professional-grade petrol chain saw for timber cutting and tree maintenance.', rentPrice: 450, img: chainSawImg, specs: ['20" bar length', '62cc engine', 'Anti-vibration'] },
  { id: 208, name: 'Arecanut Dehusker', desc: 'Belt-driven arecanut dehusking machine for efficient betel nut processing.', rentPrice: 700, img: dehuskerImg, specs: ['200kg/hr output', '3 HP motor', 'Adjustable rollers'] },
];

const Rentals = () => {
  const { bookRental } = useStore();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [dates, setDates] = useState({ start: '', end: '' });
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [confirmed, setConfirmed] = useState(null);

  const days = dates.start && dates.end ? Math.max(1, Math.ceil((new Date(dates.end) - new Date(dates.start)) / 86400000)) : 0;

  const handleSelect = (m) => { setSelected(m); setStep(1); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleDatesNext = () => {
    if (!dates.start || !dates.end) return alert('Select both dates.');
    if (new Date(dates.end) < new Date(dates.start)) return alert('End date must be after start.');
    setStep(2);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const rental = bookRental(selected, dates, customer);
    setConfirmed(rental);
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleReset = () => { setStep(0); setSelected(null); setDates({ start: '', end: '' }); setCustomer({ name: '', phone: '', address: '' }); setConfirmed(null); };

  return (
    <div className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="container">

        {/* Header */}
        {step === 0 && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Rent Farm Machinery</h2>
            <p className="section-subtitle" style={{ maxWidth: 600, margin: '0 auto' }}>
              Affordable daily rentals for professional-grade agricultural equipment. Book in 3 simple steps.
            </p>
          </div>
        )}

        {/* Steps bar */}
        {step >= 1 && step <= 2 && (
          <div className="steps" style={{ maxWidth: 500, margin: '0 auto 2.5rem' }}>
            {['Select', 'Dates & Cost', 'Confirm'].map((s, i) => (
              <div key={i} className={`step ${step === i + 1 ? 'active' : ''} ${step > i + 1 ? 'completed' : ''}`}>{s}</div>
            ))}
          </div>
        )}

        {/* Step 0 — Machine grid */}
        {step === 0 && (
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
            {MACHINES.map((m, idx) => (
              <FadeContent key={m.id} delay={idx * 60} duration={400}>
                <div className="product-card" style={{ cursor: 'pointer' }} onClick={() => handleSelect(m)}>
                  <div className="product-image-container" style={{ height: 200, background: '#f7f9f7' }}>
                    <img src={m.img} alt={m.name} className="product-image" style={{ objectFit: 'contain', padding: '1rem' }} />
                  </div>
                  <div className="product-info">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h3 className="product-title" style={{ fontSize: '1.05rem' }}>{m.name}</h3>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>₹{m.rentPrice}</span>
                        <div style={{ fontSize: '.75rem', color: 'var(--text-light)' }}>per day</div>
                      </div>
                    </div>
                    <p className="product-desc" style={{ fontSize: '.85rem', marginBottom: '.75rem' }}>{m.desc}</p>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap', marginBottom: '.75rem' }}>
                      {m.specs.map((s, i) => (
                        <span key={i} style={{ background: 'var(--accent)', color: 'var(--primary)', padding: '3px 8px', borderRadius: 6, fontSize: '.72rem', fontWeight: 600 }}>{s}</span>
                      ))}
                    </div>
                    <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '.9rem', padding: '.6rem' }}>
                      Book Now <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </FadeContent>
            ))}
          </div>
        )}

        {/* Step 1 — Dates */}
        {step === 1 && selected && (
          <div style={{ maxWidth: 580, margin: '0 auto' }}>
            <div className="booking-card">
              <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', alignItems: 'center' }}>
                <img src={selected.img} alt={selected.name} style={{ width: 90, height: 90, borderRadius: 14, objectFit: 'contain', background: '#f7f9f7', padding: 8 }} />
                <div>
                  <h3 style={{ marginBottom: 4 }}>{selected.name}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '.9rem', margin: 0 }}>{selected.desc}</p>
                  <span style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.15rem' }}>₹{selected.rentPrice}/day</span>
                </div>
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="input-label"><Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Start Date</label>
                <input type="date" className="input-field" value={dates.start} onChange={e => setDates({ ...dates, start: e.target.value })} min={new Date().toISOString().split('T')[0]} />
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="input-label"><Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />End Date</label>
                <input type="date" className="input-field" value={dates.end} onChange={e => setDates({ ...dates, end: e.target.value })} min={dates.start || new Date().toISOString().split('T')[0]} />
              </div>
              {days > 0 && (
                <div style={{ background: 'var(--accent)', borderRadius: 12, padding: '1rem 1.25rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.3rem', fontSize: '.95rem' }}>
                    <span>{days} day{days > 1 ? 's' : ''} × ₹{selected.rentPrice}</span>
                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.2rem' }}>₹{(days * selected.rentPrice).toLocaleString()}</span>
                  </div>
                  <div style={{ fontSize: '.8rem', color: 'var(--text-light)' }}>Delivery and pickup included</div>
                </div>
              )}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(0)}><ArrowLeft size={16} /> Back</button>
                <button className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={handleDatesNext}>Continue</button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Customer */}
        {step === 2 && (
          <div style={{ maxWidth: 580, margin: '0 auto' }}>
            <div className="booking-card">
              <h3 style={{ marginBottom: '1.25rem' }}>Your Details</h3>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label className="input-label"><User size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Full Name</label>
                  <input className="input-field" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} required placeholder="Enter your full name" />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label className="input-label"><Phone size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Phone</label>
                  <input className="input-field" type="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="input-label"><MapPin size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Delivery Address</label>
                  <textarea className="input-field" rows={3} value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} required placeholder="Village / farm address for delivery" />
                </div>
                <div style={{ background: '#F8FAFC', borderRadius: 12, padding: '1.25rem', marginBottom: '1.5rem', border: '1px solid #E5E7EB' }}>
                  <div style={{ fontWeight: 700, marginBottom: '.6rem' }}>Booking Summary</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.9rem', marginBottom: '.3rem' }}><span>{selected.name}</span><span>₹{selected.rentPrice}/day</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.9rem', marginBottom: '.3rem' }}><span>{dates.start} → {dates.end}</span><span>{days} day{days > 1 ? 's' : ''}</span></div>
                  <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '.6rem 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--primary)', fontSize: '1.15rem' }}><span>Total</span><span>₹{(days * selected.rentPrice).toLocaleString()}</span></div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
                  <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>Confirm Booking</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Step 3 — Confirmation */}
        {step === 3 && confirmed && (
          <div style={{ maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
            <div className="booking-card" style={{ padding: '2.5rem 2rem' }}>
              <CheckCircle size={60} color="#16A34A" style={{ marginBottom: '.75rem' }} />
              <h2 style={{ color: '#16A34A', marginBottom: '.4rem', fontSize: '1.75rem' }}>Booking Confirmed!</h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>ID: <strong style={{ letterSpacing: 1 }}>{confirmed.id}</strong></p>
              <div style={{ background: '#F8FAFC', borderRadius: 12, padding: '1.25rem', textAlign: 'left', marginBottom: '1.5rem', border: '1px solid #E5E7EB' }}>
                <div style={{ marginBottom: '.5rem' }}><strong>Machine:</strong> {confirmed.machine.name}</div>
                <div style={{ marginBottom: '.5rem' }}><strong>Dates:</strong> {confirmed.dates.start} → {confirmed.dates.end} ({confirmed.days} days)</div>
                <div style={{ marginBottom: '.5rem' }}><strong>Customer:</strong> {confirmed.customer.name}</div>
                <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '.5rem 0' }} />
                <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>Total: ₹{confirmed.totalCost.toLocaleString()}</div>
              </div>
              <button className="btn-primary" onClick={handleReset} style={{ width: '100%', justifyContent: 'center' }}>Book Another Machine</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rentals;
