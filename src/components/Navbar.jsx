import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import logoImg from '../assets/images/dhaara_logo.png';
import { useStore } from '../context/StoreContext';
import CartSidebar from './CartSidebar';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartCount } = useStore();
  const location = useLocation();

  React.useEffect(() => {
    const h = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const isActive = (p) => location.pathname === p ? 'active-link' : '';

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} style={isScrolled ? { boxShadow: '0 4px 20px rgba(0,0,0,.08)' } : {}}>
        <div className="container nav-container">
          <Link to="/" className="logo-container">
            <img src={logoImg} alt="Dhaara" className="logo" />
          </Link>
          <div className="nav-links">
            <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
            <Link to="/shop" className={`nav-link ${isActive('/shop')}`}>Shop</Link>
            <Link to="/rentals" className={`nav-link ${isActive('/rentals')}`}>Rentals</Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
          </div>
          <button onClick={() => setCartOpen(true)} style={{ position: 'relative', cursor: 'pointer', background: 'none', border: 'none' }}>
            <ShoppingBag size={24} color="var(--primary)" />
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -8, right: -8, background: '#DC2626', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
