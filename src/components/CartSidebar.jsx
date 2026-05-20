import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CartSidebar = ({ open, onClose }) => {
  const { cart, removeFromCart, updateCartQty, cartTotal, cartCount } = useStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-sidebar ${open ? 'open' : ''}`}>
        <div className="cart-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShoppingBag size={22} /> Cart ({cartCount})
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-light)' }}>
              <ShoppingBag size={48} style={{ opacity: .3, marginBottom: '1rem' }} />
              <p>Your cart is empty</p>
              <button className="btn-outline" style={{ marginTop: '1rem' }} onClick={() => { onClose(); navigate('/shop'); }}>
                Browse Products
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <span style={{ fontWeight: 600, fontSize: '.95rem' }}>{item.name}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>₹{item.price.toLocaleString()}</span>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateCartQty(item.id, item.qty - 1)}>
                      <Minus size={14} />
                    </button>
                    <span style={{ fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateCartQty(item.id, item.qty + 1)}>
                      <Plus size={14} />
                    </button>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto', color: '#DC2626' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontWeight: 600 }}>Subtotal</span>
              <span style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--primary)' }}>₹{cartTotal.toLocaleString()}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCheckout}>
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
