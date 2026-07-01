import React, { createContext, useState, useEffect, useContext } from 'react';
import { mockProducts } from '../data/mockData';

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  // Theme State
  const [themeMode, setThemeMode] = useState(() => {
    const savedTheme = localStorage.getItem('themeMode');
    return savedTheme || 'light';
  });

  // Products State (initialized with mockProducts, dynamically updated when user adds reviews)
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('shopProducts');
    return savedProducts ? JSON.parse(savedProducts) : mockProducts;
  });

  // Cart State: { product, quantity, color, size }
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Wishlist State: array of product IDs
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('shopWishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  // Persist states to local storage
  useEffect(() => {
    localStorage.setItem('themeMode', themeMode);
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('shopProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('shopCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Theme Controller
  const toggleThemeMode = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Cart Operations
  const addToCart = (product, quantity = 1, color = null, size = null) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.color?.hex === color?.hex &&
          item.size === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, quantity, color, size }];
    });
  };

  const removeFromCart = (productId, colorHex = null, size = null) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.product.id === productId &&
            item.color?.hex === colorHex &&
            item.size === size)
      )
    );
  };

  const updateCartQuantity = (productId, colorHex = null, size = null, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, colorHex, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.color?.hex === colorHex &&
        item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  // Review System (Simulated Backend updates)
  const addProductReview = (productId, review) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id === productId) {
          const updatedReviews = [
            ...(product.reviews || []),
            {
              id: Date.now(),
              author: review.author || 'Anonymous User',
              rating: Number(review.rating),
              comment: review.comment,
              date: new Date().toISOString().split('T')[0],
            },
          ];

          // Re-calculate average rating
          const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
          const newAvgRating = parseFloat((totalRating / updatedReviews.length).toFixed(1));

          return {
            ...product,
            reviews: updatedReviews,
            reviewsCount: updatedReviews.length,
            rating: newAvgRating,
          };
        }
        return product;
      })
    );
  };

  // Cart summary calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const taxRate = 0.08; // 8% tax
  const cartTax = parseFloat((cartSubtotal * taxRate).toFixed(2));
  const shippingFee = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15; // Free shipping over $150
  const cartTotal = parseFloat((cartSubtotal + cartTax + shippingFee).toFixed(2));

  // Reset Filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange([0, 1000]);
    setRatingFilter(0);
    setSortBy('featured');
  };

  return (
    <ShopContext.Provider
      value={{
        themeMode,
        toggleThemeMode,
        products,
        cart,
        wishlist,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        ratingFilter,
        setRatingFilter,
        sortBy,
        setSortBy,
        resetFilters,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        addProductReview,
        cartCount,
        cartSubtotal,
        cartTax,
        shippingFee,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
