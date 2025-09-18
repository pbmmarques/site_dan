
import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('aurora-wishlist');
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('aurora-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = (artwork) => {
    setWishlistItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === artwork.id);
      if (existingItem) {
        return prevItems; // Item already in wishlist
      }
      return [...prevItems, artwork];
    });
  };

  const removeFromWishlist = (artworkId) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== artworkId));
  };

  const isInWishlist = (artworkId) => {
    return wishlistItems.some(item => item.id === artworkId);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
