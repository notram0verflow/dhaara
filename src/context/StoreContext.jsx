import React, { createContext, useState, useContext, useEffect } from 'react';

const StoreContext = createContext();
export const useStore = () => useContext(StoreContext);

const DEFAULTS = {
  marketPrices: [
    { id: 1, name: 'Arecanut (ಅಡಿಕೆ)', price: 38500, unit: 'Qtl', trend: 'up', change: '+1.2%' },
    { id: 2, name: 'Coconut (ತೆಂಗು)', price: 14200, unit: 'Qtl', trend: 'up', change: '+0.8%' },
    { id: 3, name: 'Black Pepper (ಕಾಳುಮೆಣಸು)', price: 62100, unit: 'Qtl', trend: 'down', change: '-0.5%' },
  ],
  contactInfo: {
    phone: '+91 98765 43210',
    altPhone: '+91 98765 43211',
    email: 'info@dhaara.in',
    whatsapp: '+91 98765 43210',
    address: 'Dhaara Enterprises, Karnataka, India',
    companyName: 'Dhaara',
    tagline: 'The Trusted Partner for Growers',
  },
  adminPassword: 'dhaara2026',
};

const load = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
};

const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const StoreProvider = ({ children }) => {
  // ---------- STATE ----------
  const [marketPrices, setMarketPrices] = useState(() => load('dh_prices', DEFAULTS.marketPrices));
  const [contactInfo, setContactInfo] = useState(() => load('dh_contact', DEFAULTS.contactInfo));
  const [cart, setCart] = useState(() => load('dh_cart', []));
  const [rentals, setRentals] = useState(() => load('dh_rentals', []));
  const [orders, setOrders] = useState(() => load('dh_orders', []));
  const [isAdminAuth, setIsAdminAuth] = useState(false);

  // Persist on change
  useEffect(() => { save('dh_prices', marketPrices); }, [marketPrices]);
  useEffect(() => { save('dh_contact', contactInfo); }, [contactInfo]);
  useEffect(() => { save('dh_cart', cart); }, [cart]);
  useEffect(() => { save('dh_rentals', rentals); }, [rentals]);
  useEffect(() => { save('dh_orders', orders); }, [orders]);

  // ---------- ADMIN AUTH ----------
  const adminLogin = (password) => {
    if (password === DEFAULTS.adminPassword) {
      setIsAdminAuth(true);
      return true;
    }
    return false;
  };
  const adminLogout = () => setIsAdminAuth(false);

  // ---------- MARKET ----------
  const updateMarketPrice = (id, newPrice, change) => {
    setMarketPrices(prev => prev.map(item => {
      if (item.id === id) {
        const trend = newPrice >= item.price ? 'up' : 'down';
        return { ...item, price: Number(newPrice), trend, change: change || (trend === 'up' ? '+0.0%' : '-0.0%') };
      }
      return item;
    }));
  };

  const addMarketItem = (name, price, unit) => {
    const id = Date.now();
    setMarketPrices(prev => [...prev, { id, name, price: Number(price), unit, trend: 'up', change: '+0.0%' }]);
  };

  const removeMarketItem = (id) => {
    setMarketPrices(prev => prev.filter(item => item.id !== id));
  };

  // ---------- CONTACT ----------
  const updateContactInfo = (newInfo) => {
    setContactInfo(prev => ({ ...prev, ...newInfo }));
  };

  // ---------- CART ----------
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.id !== productId));
  };

  const updateCartQty = (productId, qty) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart(prev => prev.map(i => i.id === productId ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // ---------- ORDERS ----------
  const placeOrder = (customerInfo) => {
    const order = {
      id: 'ORD-' + Date.now().toString(36).toUpperCase(),
      items: [...cart],
      total: cartTotal,
      customer: customerInfo,
      status: 'Confirmed',
      date: new Date().toISOString(),
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  };

  // ---------- RENTALS ----------
  const bookRental = (machine, dates, customer) => {
    const startDate = new Date(dates.start);
    const endDate = new Date(dates.end);
    const days = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)));
    const totalCost = days * machine.rentPrice;

    const rental = {
      id: 'RNT-' + Date.now().toString(36).toUpperCase(),
      machine: { id: machine.id, name: machine.name, rentPrice: machine.rentPrice },
      dates,
      days,
      totalCost,
      customer,
      status: 'Confirmed',
      bookedAt: new Date().toISOString(),
    };
    setRentals(prev => [rental, ...prev]);
    return rental;
  };

  const updateRentalStatus = (id, status) => {
    setRentals(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  // ---------- PROVIDER ----------
  return (
    <StoreContext.Provider value={{
      marketPrices, updateMarketPrice, addMarketItem, removeMarketItem,
      contactInfo, updateContactInfo,
      cart, addToCart, removeFromCart, updateCartQty, clearCart, cartTotal, cartCount,
      orders, placeOrder,
      rentals, bookRental, updateRentalStatus,
      isAdminAuth, adminLogin, adminLogout,
    }}>
      {children}
    </StoreContext.Provider>
  );
};
