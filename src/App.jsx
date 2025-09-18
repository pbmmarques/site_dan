
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Gallery from '@/pages/Gallery';
import ArtworkDetail from '@/pages/ArtworkDetail';
import About from '@/pages/About';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Helmet>
              <title>Aurora Galeria de Arte - Obras Exclusivas e Coleções Únicas</title>
              <meta name="description" content="Descubra obras de arte exclusivas na Aurora Galeria. Coleções únicas de artistas renomados com entrega segura e certificado de autenticidade." />
            </Helmet>
            
            <Header />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/galeria" element={<Gallery />} />
                <Route path="/obra/:id" element={<ArtworkDetail />} />
                <Route path="/sobre" element={<About />} />
                <Route path="/carrinho" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>
            
            <Footer />
            <Toaster />
          </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
