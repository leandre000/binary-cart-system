
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/api/productService';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart, cartItems, updateCartItem, removeFromCart } = useCart();
  
  // Check if product is already in cart
  const cartItem = cartItems.find(item => item.productCode === product.code);
  
  const handleAddToCart = async () => {
    try {
      await addToCart(product.code, 1);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };
  
  const handleIncreaseQuantity = async () => {
    if (cartItem) {
      try {
        await updateCartItem(cartItem.id, cartItem.quantity + 1);
      } catch (error) {
        console.error('Failed to update cart:', error);
      }
    }
  };
  
  const handleDecreaseQuantity = async () => {
    if (!cartItem) return;
    
    try {
      if (cartItem.quantity === 1) {
        await removeFromCart(cartItem.id);
      } else {
        await updateCartItem(cartItem.id, cartItem.quantity - 1);
      }
    } catch (error) {
      console.error('Failed to update cart:', error);
    }
  };
  
  // Placeholder image if no image URL is provided
  const imageUrl = product.imageUrl || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158';
  
  return (
    <div className="product-card bg-white rounded-lg overflow-hidden shadow-md h-full flex flex-col">
      <Link to={`/product/${product.code}`} className="block overflow-hidden h-48">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.code}`} className="flex-grow">
            <h3 className="font-semibold text-lg hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
          
          <Badge variant="secondary" className="capitalize">
            {product.productType.toLowerCase()}
          </Badge>
        </div>
        
        <div className="mb-3 text-sm text-gray-600 flex-grow">
          <p className="mb-2">Product Code: {product.code}</p>
          <p>Available: {product.availableQuantity}</p>
        </div>
        
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
          </div>
          
          {isAuthenticated && (
            <div>
              {!cartItem ? (
                <Button 
                  onClick={handleAddToCart} 
                  className="w-full bg-secondary hover:bg-secondary/90"
                  disabled={product.availableQuantity === 0}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {product.availableQuantity === 0 ? 'Out of stock' : 'Add to Cart'}
                </Button>
              ) : (
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleDecreaseQuantity}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  
                  <span className="mx-2 font-medium text-center w-8">{cartItem.quantity}</span>
                  
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleIncreaseQuantity}
                    disabled={cartItem.quantity >= product.availableQuantity}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
