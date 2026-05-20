import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Lock, LogOut, Save, Trash2, Plus, TrendingUp, TrendingDown, ShoppingBag, Tractor, Settings, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Admin = () => {
  const { isAdminAuth, adminLogin, adminLogout, marketPrices, updateMarketPrice, addMarketItem, removeMarketItem, contactInfo, updateContactInfo, orders, rentals, updateRentalStatus } = useStore();
  const [pw, setPw] = useState('');
  const [tab, setTab] = useState('prices');
  const [editPrices, setEditPrices] = useState({});
  const [newItem, setNewItem] = useState({ name: '', price: '', unit: 'Qtl' });
  const [editContact, setEditContact] = useState({ ...contactInfo });

  const handleLogin = (e) => {
    e.preventDefault();
    if (!adminLogin(pw)) alert('Wrong password.');
    setPw('');
  };

  if (!isAdminAuth) {
    return (
      <div className="admin-login-wrapper">
        <div className="booking-card" style={{ maxWidth: 400, width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <Lock size={40} color="var(--primary)" />
            <h3 style={{ marginTop: '.75rem' }}>Admin Login</h3>
            <p style={{ color: 'var(--text-light)', fontSize: '.9rem' }}>Enter the admin password to continue.</p>
          </div>
          <form onSubmit={handleLogin}>
            <input className="input-field" type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} style={{ marginBottom: '1rem' }} />
            <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'prices', label: 'Market Prices', icon: <TrendingUp size={16} /> },
    { id: 'contact', label: 'Contact Info', icon: <Phone size={16} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={16} /> },
    { id: 'rentals', label: 'Rentals', icon: <Tractor size={16} /> },
  ];

  return (
    <div className="section-padding" style={{ background: '#F3F4F6', minHeight: '70vh' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Settings size={28} color="var(--primary)" /><h2 style={{ marginBottom: 0 }}>Admin Dashboard</h2></div>
          <button className="btn-outline" onClick={adminLogout} style={{ color: '#DC2626', borderColor: '#DC2626' }}><LogOut size={16} /> Logout</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div className="stat-card"><div className="stat-number">{orders.length}</div><div className="stat-label">Total Orders</div></div>
          <div className="stat-card"><div className="stat-number">{rentals.length}</div><div className="stat-label">Rental Bookings</div></div>
          <div className="stat-card"><div className="stat-number">{marketPrices.length}</div><div className="stat-label">Market Items</div></div>
          <div className="stat-card"><div className="stat-number">₹{orders.reduce((s, o) => s + o.total, 0).toLocaleString()}</div><div className="stat-label">Revenue</div></div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          {tabs.map(t => (
            <button key={t.id} className={`admin-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Prices Tab */}
        {tab === 'prices' && (
          <div className="admin-card" style={{ padding: '1.5rem' }}>
            {marketPrices.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid #F3F4F6' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: '.85rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    ₹{item.price.toLocaleString()}/{item.unit} {item.trend === 'up' ? <TrendingUp size={14} color="#16A34A" /> : <TrendingDown size={14} color="#DC2626" />}
                  </div>
                </div>
                <input type="number" className="input-field" placeholder="New price" style={{ width: 120, padding: '.5rem' }} value={editPrices[item.id] || ''} onChange={e => setEditPrices({ ...editPrices, [item.id]: e.target.value })} />
                <button className="btn-primary" style={{ padding: '.5rem .75rem' }} onClick={() => { if (editPrices[item.id]) { updateMarketPrice(item.id, editPrices[item.id]); setEditPrices({ ...editPrices, [item.id]: '' }); } }}><Save size={16} /></button>
                <button className="btn-danger" onClick={() => removeMarketItem(item.id)}><Trash2 size={16} /></button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '1.5rem', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}><label className="input-label">Name</label><input className="input-field" placeholder="e.g. Cardamom" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></div>
              <div style={{ width: 100 }}><label className="input-label">Price</label><input className="input-field" type="number" placeholder="₹" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} /></div>
              <div style={{ width: 80 }}><label className="input-label">Unit</label><input className="input-field" placeholder="Qtl" value={newItem.unit} onChange={e => setNewItem({ ...newItem, unit: e.target.value })} /></div>
              <button className="btn-primary" onClick={() => { if (newItem.name && newItem.price) { addMarketItem(newItem.name, newItem.price, newItem.unit); setNewItem({ name: '', price: '', unit: 'Qtl' }); } }}><Plus size={16} /> Add</button>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {tab === 'contact' && (
          <div className="admin-card" style={{ padding: '1.5rem' }}>
            {[
              { key: 'companyName', label: 'Company Name', icon: <Settings size={16} /> },
              { key: 'tagline', label: 'Tagline', icon: <Settings size={16} /> },
              { key: 'phone', label: 'Phone', icon: <Phone size={16} /> },
              { key: 'altPhone', label: 'Alt Phone', icon: <Phone size={16} /> },
              { key: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle size={16} /> },
              { key: 'email', label: 'Email', icon: <Mail size={16} /> },
              { key: 'address', label: 'Address', icon: <MapPin size={16} /> },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: '1rem' }}>
                <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{f.icon} {f.label}</label>
                <input className="input-field" value={editContact[f.key] || ''} onChange={e => setEditContact({ ...editContact, [f.key]: e.target.value })} />
              </div>
            ))}
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { updateContactInfo(editContact); alert('Contact info updated!'); }}>
              <Save size={18} /> Save Changes
            </button>
          </div>
        )}

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div className="admin-card" style={{ padding: '1.5rem' }}>
            {orders.length === 0 ? <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>No orders yet.</p> : orders.map(o => (
              <div key={o.id} style={{ padding: '1rem', border: '1px solid #E5E7EB', borderRadius: 12, marginBottom: '.75rem', background: '#FAFBFC' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.5rem' }}>
                  <strong>{o.id}</strong>
                  <span className="badge badge-green">{o.status}</span>
                </div>
                <div style={{ fontSize: '.9rem', color: 'var(--text-light)' }}>{o.customer.name} • {o.customer.phone}</div>
                <div style={{ fontSize: '.9rem', color: 'var(--text-light)' }}>{o.items.map(i => `${i.name}×${i.qty}`).join(', ')}</div>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '.4rem' }}>₹{o.total.toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}

        {/* Rentals Tab */}
        {tab === 'rentals' && (
          <div className="admin-card" style={{ padding: '1.5rem' }}>
            {rentals.length === 0 ? <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>No rental bookings yet.</p> : rentals.map(r => (
              <div key={r.id} style={{ padding: '1rem', border: '1px solid #E5E7EB', borderRadius: 12, marginBottom: '.75rem', background: '#FAFBFC' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.5rem' }}>
                  <strong>{r.id}</strong>
                  <select value={r.status} onChange={e => updateRentalStatus(r.id, e.target.value)} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #D1D5DB', fontWeight: 600, fontSize: '.85rem' }}>
                    <option>Confirmed</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
                <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{r.machine.name}</div>
                <div style={{ fontSize: '.9rem', color: 'var(--text-light)' }}>{r.customer?.name} • {r.dates.start} → {r.dates.end} ({r.days}d)</div>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '.4rem' }}>₹{r.totalCost.toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
