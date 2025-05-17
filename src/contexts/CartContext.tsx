
import React, { createContext, useState, useEffect, useContext } from 'react';
import { CartItem, cartService } from '../api/cartService';
import { useAuth } from './AuthContext';
import { useToast } from '@/hooks/use-toast';

interface CartContextType {
  cartItems: CartItem[];
  loading: boolean;
  addToCart: (productCode: string, quantity: number) => Promise<void>;
  updateCartItem: (cartItemId: number, quantity: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Calculate total item count and cart value
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.productPrice * item.quantity), 0);

  useEffect(() => {
    // Fetch cart items when user changes or auth state changes
    const fetchCartItems = async () => {
      if (user && isAuthenticated) {
        try {
          setLoading(true);
          const items = await cartService.getCartItems(user.id);
          setCartItems(items);
        } catch (error) {
          console.error('Failed to fetch cart:', error);
          toast({
            title: "Error",
            description: "Failed to load your shopping cart",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      } else {
        setCartItems([]);
      }
    };

    fetchCartItems();
  }, [user, isAuthenticated, toast]);

  const addToCart = async (productCode: string, quantity: number) => {
    if (!user) return;
    
    try {
      setLoading(true);
      await cartService.addItemToCart(user.id, productCode, quantity);
      // Refresh cart after adding
      const updatedCart = await cartService.getCartItems(user.id);
      setCartItems(updatedCart);
      toast({
        title: "Added to cart",
        description: `${quantity} item(s) added to your cart`,
      });
    } catch (error: any) {
      console.error('Failed to add to cart:', error);
      const message = error.response?.data?.message || 'Failed to add item to cart';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (cartItemId: number, quantity: number) => {
    if (!user) return;
    
    try {
      setLoading(true);
      await cartService.updateCartItem(user.id, cartItemId, quantity);
      // Refresh cart after update
      const updatedCart = await cartService.getCartItems(user.id);
      setCartItems(updatedCart);
      toast({
        title: "Cart updated",
        description: "Item quantity updated",
      });
    } catch (error: any) {
      console.error('Failed to update cart:', error);
      const message = error.response?.data?.message || 'Failed to update item';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (cartItemId: number) => {
    if (!user) return;
    
    try {
      setLoading(true);
      await cartService.removeCartItem(user.id, cartItemId);
      // Refresh cart after removal
      const updatedCart = await cartService.getCartItems(user.id);
      setCartItems(updatedCart);
      toast({
        title: "Item removed",
        description: "Item removed from your cart",
      });
    } catch (error: any) {
      console.error('Failed to remove from cart:', error);
      const message = error.response?.data?.message || 'Failed to remove item';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      await cartService.clearCart(user.id);
      setCartItems([]);
      toast({
        title: "Cart cleared",
        description: "All items have been removed from your cart",
      });
    } catch (error: any) {
      console.error('Failed to clear cart:', error);
      const message = error.response?.data?.message || 'Failed to clear cart';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    itemCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
