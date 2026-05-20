import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Rentals from './pages/Rentals';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { StoreProvider } from './context/StoreContext';

const App = () => (
  <StoreProvider>
    <Router>
      <div className="app">
        <Navbar />
        <div style={{ paddingTop: '72px', minHeight: 'calc(100vh - 300px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dhaara-admin" element={<Admin />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  </StoreProvider>
);

export default App;
