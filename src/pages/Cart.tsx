
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Trash, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { purchaseService } from '@/api/purchaseService';
import { useToast } from '@/hooks/use-toast';

const Cart: React.FC = () => {
  const { cartItems, updateCartItem, removeFromCart, clearCart, itemCount, cartTotal } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Waiting</h1>
          <p className="text-muted-foreground mb-8">
            Please sign in to view your shopping cart and continue shopping.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/login">
                Sign In
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!user) return;

    try {
      setCheckoutLoading(true);
      await purchaseService.checkoutCart(user.id);
      toast({
        title: "Checkout successful",
        description: "Your order has been placed successfully!",
      });
      navigate('/orders');
    } catch (error: any) {
      console.error('Checkout failed:', error);
      const message = error.response?.data?.message || 'Failed to complete checkout';
      toast({
        title: "Checkout failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleUpdateQuantity = async (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      await removeFromCart(cartItemId);
    } else {
      await updateCartItem(cartItemId, newQuantity);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Button asChild size="lg">
            <Link to="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="hidden md:grid grid-cols-6 gap-4 mb-4 text-sm font-medium text-muted-foreground">
              <div className="col-span-3">Product</div>
              <div className="text-center">Price</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Total</div>
            </div>
            
            <Separator className="mb-6" />
            
            {cartItems.map((item) => (
              <div key={item.id}>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center py-4">
                  {/* Product */}
                  <div className="md:col-span-3">
                    <div className="flex items-center">
                      <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden mr-4">
                        <img
                          src={`https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150`}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link 
                          to={`/product/${item.productCode}`}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {item.productName}
                        </Link>
                        <div className="text-sm text-muted-foreground mt-1">
                          Code: {item.productCode}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="md:text-center">
                    <div className="text-sm text-muted-foreground md:hidden">Price:</div>
                    <div>${item.productPrice.toFixed(2)}</div>
                  </div>
                  
                  {/* Quantity */}
                  <div>
                    <div className="text-sm text-muted-foreground md:hidden mb-1">Quantity:</div>
                    <div className="flex items-center md:justify-center">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="mx-3 w-8 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Total and remove button */}
                  <div className="flex items-center justify-between md:justify-end">
                    <div>
                      <div className="text-sm text-muted-foreground md:hidden">Total:</div>
                      <div className="font-medium">${(item.productPrice * item.quantity).toFixed(2)}</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive ml-4"
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Separator />
              </div>
            ))}
            
            <div className="flex justify-between mt-6">
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearCart}
                className="text-muted-foreground"
              >
                Clear Cart
              </Button>
              
              <Button asChild variant="ghost" size="sm">
                <Link to="/products">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Continue Shopping
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Items ({itemCount})</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              
              <Separator className="my-3" />
              
              <div className="flex justify-between font-bold">
                <span>Order Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full mt-6" 
              size="lg"
              onClick={handleCheckout}
              disabled={checkoutLoading}
            >
              {checkoutLoading ? "Processing..." : "Proceed to Checkout"}
            </Button>
            
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Secure checkout powered by Binary Supermarket
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
