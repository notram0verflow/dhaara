import React, { useState } from 'react';
import { ShoppingCart, Filter, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import FadeContent from '../components/FadeContent';
import weedMatImg from '../assets/images/weed_mat.png';
import shadeNetImg from '../assets/images/green_shade_net.png';
import tarpaulinImg from '../assets/images/tarpaulin.png';
import toolsImg from '../assets/images/agriculture_tools.png';
import baleNetImg from '../assets/images/bale_net.png';

const ALL_PRODUCTS = [
  { id: 1, name: 'Premium Weed Mat', desc: 'Heavy-duty 100m roll. Blocks sunlight, retains moisture.', price: 2500, img: weedMatImg, category: 'Protection' },
  { id: 2, name: 'Green Shade Net (70%)', desc: 'Optimal light control for greenhouses & nurseries.', price: 1800, img: shadeNetImg, category: 'Protection' },
  { id: 3, name: 'Krushi Tools Kit', desc: 'Premium sickle & spade set. Forged steel, wooden handles.', price: 850, img: toolsImg, category: 'Tools' },
  { id: 4, name: 'Protection Net (ಬಲೆ)', desc: 'Multi-purpose netting for crop & bird protection.', price: 1200, img: baleNetImg, category: 'Protection' },
  { id: 5, name: 'HD Tarpaulin 15×15ft', desc: 'Waterproof heavy-duty cover. UV resistant.', price: 3200, img: tarpaulinImg, category: 'Protection' },
];

const CATEGORIES = ['All', 'Protection', 'Tools'];

const Shop = () => {
  const { addToCart } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [toast, setToast] = useState('');

  const filtered = ALL_PRODUCTS.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAdd = (product) => {
    addToCart(product);
    setToast(product.name);
    setTimeout(() => setToast(''), 2000);
  };

  return (
    <div className="section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2>Shop Agriculture Products</h2>
          <p className="section-subtitle">Premium equipment and materials delivered to your farm.</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input className="input-field" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
          </div>
          <div style={{ display: 'flex', gap: '.5rem' }}>
            {CATEGORIES.map(c => (
              <button key={c} className={category === c ? 'btn-primary' : 'btn-outline'} style={{ padding: '.5rem 1rem', fontSize: '.85rem' }} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="products-grid">
          {filtered.map((product, idx) => (
            <FadeContent key={product.id} delay={idx * 80} duration={500}>
              <div className="product-card">
                <div className="product-image-container">
                  <img src={product.img} alt={product.name} className="product-image" />
                  <span className="badge badge-green" style={{ position: 'absolute', top: 12, left: 12 }}>{product.category}</span>
                </div>
                <div className="product-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '.35rem' }}>
                    <h3 className="product-title">{product.name}</h3>
                    <span className="price-value" style={{ fontSize: '1.15rem', whiteSpace: 'nowrap' }}>₹{product.price.toLocaleString()}</span>
                  </div>
                  <p className="product-desc">{product.desc}</p>
                  <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => handleAdd(product)}>
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                </div>
              </div>
            </FadeContent>
          ))}
        </div>

        {filtered.length === 0 && <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>No products found.</p>}
      </div>

      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 24, right: 24, background: 'var(--primary)', color: '#fff', padding: '1rem 1.5rem', borderRadius: 12, boxShadow: 'var(--shadow-lg)', zIndex: 999, display: 'flex', alignItems: 'center', gap: 8, animation: 'fadeIn .3s ease' }}>
          <ShoppingCart size={18} /> {toast} added to cart!
        </div>
      )}
    </div>
  );
};

export default Shop;
