import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, MapPin, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Checkout = () => {
  const { cart, cartTotal, placeOrder } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=details, 2=payment, 3=done
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', address: '' });
  const [order, setOrder] = useState(null);

  if (cart.length === 0 && !order) {
    return (
      <div className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Your cart is empty</h2>
          <p className="section-subtitle">Add some products before checking out.</p>
          <button className="btn-primary" onClick={() => navigate('/shop')}>Go to Shop</button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const o = placeOrder(customer);
    setOrder(o);
    setStep(3);
  };

  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: 700 }}>
        {step < 3 && (
          <div className="steps">
            {['Shipping Details', 'Payment', 'Confirmation'].map((s, i) => (
              <div key={i} className={`step ${step === i + 1 ? 'active' : ''} ${step > i + 1 ? 'completed' : ''}`}>{s}</div>
            ))}
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="booking-card">
            <h3 style={{ marginBottom: '1.25rem' }}>Shipping Information</h3>
            <div style={{ marginBottom: '1rem' }}>
              <label className="input-label"><User size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Full Name</label>
              <input className="input-field" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} required placeholder="Your full name" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label className="input-label"><Phone size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Phone</label>
                <input className="input-field" type="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="input-label">Email</label>
                <input className="input-field" type="email" value={customer.email} onChange={e => setCustomer({ ...customer, email: e.target.value })} placeholder="you@email.com" />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label"><MapPin size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Delivery Address</label>
              <textarea className="input-field" rows={3} value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="Full delivery address" />
            </div>

            {/* Order summary */}
            <div style={{ background: '#F8FAFC', borderRadius: 12, padding: '1rem', marginBottom: '1.25rem', border: '1px solid #E5E7EB' }}>
              <div style={{ fontWeight: 700, marginBottom: '.75rem' }}>Order Summary ({cart.length} items)</div>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.9rem', marginBottom: '.4rem' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '.5rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Delivery</span><span style={{ color: '#16A34A', fontWeight: 600 }}>Free</span></div>
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '.5rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--primary)', fontSize: '1.15rem' }}>
                <span>Total</span><span>₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-outline" onClick={() => navigate('/shop')}><ArrowLeft size={16} /> Back</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { if (!customer.name || !customer.phone) return alert('Fill in name & phone.'); setStep(2); }}>Continue to Payment</button>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="booking-card">
            <h3 style={{ marginBottom: '1.25rem' }}>Payment</h3>
            <form onSubmit={handlePlaceOrder}>
              <div style={{ display: 'flex', gap: '.75rem', marginBottom: '1.5rem' }}>
                {['Cash on Delivery', 'UPI / QR', 'Bank Transfer'].map((m, i) => (
                  <label key={i} style={{ flex: 1, border: '2px solid #E5E7EB', borderRadius: 12, padding: '1rem', textAlign: 'center', cursor: 'pointer', fontWeight: 600, fontSize: '.9rem', transition: 'all .2s' }}>
                    <input type="radio" name="payment" value={m} defaultChecked={i === 0} style={{ display: 'none' }} />
                    {m}
                  </label>
                ))}
              </div>
              <div style={{ background: 'var(--accent)', borderRadius: 12, padding: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)' }}>Total: ₹{cartTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn-outline" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <CreditCard size={18} /> Place Order
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Done */}
        {step === 3 && order && (
          <div className="booking-card" style={{ textAlign: 'center' }}>
            <CheckCircle size={64} color="#16A34A" style={{ marginBottom: '1rem' }} />
            <h2 style={{ color: '#16A34A', marginBottom: '.5rem' }}>Order Placed!</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Order ID: <strong>{order.id}</strong></p>
            <div style={{ background: '#F8FAFC', borderRadius: 12, padding: '1.25rem', textAlign: 'left', marginBottom: '1.5rem', border: '1px solid #E5E7EB' }}>
              {order.items.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.4rem' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '.5rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--primary)' }}>
                <span>Total</span><span>₹{order.total.toLocaleString()}</span>
              </div>
            </div>
            <button className="btn-primary" onClick={() => navigate('/')}>Back to Home</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
