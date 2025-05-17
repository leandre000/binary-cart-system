
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product, productService } from '@/api/productService';
import { ShoppingCart, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { purchaseService } from '@/api/purchaseService';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const ProductDetail: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [buyLoading, setBuyLoading] = useState(false);
  const [addToCartLoading, setAddToCartLoading] = useState(false);
  
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { addToCart, cartItems, updateCartItem, removeFromCart } = useCart();

  // Check if product is already in cart
  const cartItem = cartItems.find(item => item.productCode === code);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!code) return;

      try {
        setLoading(true);
        const productData = await productService.getProductByCode(code);
        setProduct(productData);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [code]);

  const handleBuyNow = async () => {
    if (!product || !isAuthenticated || !user) {
      if (!isAuthenticated) {
        toast({
          title: "Authentication required",
          description: "Please log in to purchase this product",
          variant: "destructive",
        });
        navigate('/login', { state: { from: `/product/${code}` } });
      }
      return;
    }

    try {
      setBuyLoading(true);
      await purchaseService.buyProductDirectly(user.id, product.code, quantity);
      toast({
        title: "Purchase successful",
        description: `You've purchased ${quantity} ${quantity > 1 ? 'items' : 'item'}`,
        variant: "default",
      });
      // Refresh product details to update available quantity
      const updatedProduct = await productService.getProductByCode(product.code);
      setProduct(updatedProduct);
    } catch (error: any) {
      console.error('Purchase failed:', error);
      const message = error.response?.data?.message || 'Failed to complete purchase';
      toast({
        title: "Purchase failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setBuyLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product || !isAuthenticated || !user) {
      if (!isAuthenticated) {
        toast({
          title: "Authentication required",
          description: "Please log in to add items to your cart",
          variant: "destructive",
        });
        navigate('/login', { state: { from: `/product/${code}` } });
      }
      return;
    }

    try {
      setAddToCartLoading(true);
      if (cartItem) {
        await updateCartItem(cartItem.id, cartItem.quantity + quantity);
      } else {
        await addToCart(product.code, quantity);
      }
      toast({
        title: "Added to cart",
        description: `${quantity} ${quantity > 1 ? 'items' : 'item'} added to your cart`,
      });
    } catch (error: any) {
      console.error('Failed to add to cart:', error);
      const message = error.response?.data?.message || 'Failed to add item to cart';
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setAddToCartLoading(false);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const incrementQuantity = () => {
    if (product && quantity < product.availableQuantity) {
      setQuantity(quantity + 1);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2 animate-pulse">
            <div className="aspect-square bg-gray-200 rounded-lg"></div>
          </div>
          <div className="md:w-1/2">
            <div className="h-8 bg-gray-200 rounded mb-4 w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded mb-2 w-1/4"></div>
            <div className="h-4 bg-gray-200 rounded mb-6 w-1/2"></div>
            <div className="h-24 bg-gray-200 rounded mb-6"></div>
            <div className="h-10 bg-gray-200 rounded mb-4"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-bold mb-6">Product Not Found</h1>
        <p className="text-lg text-muted-foreground mb-6">
          {error || "The product you're looking for might have been removed or doesn't exist."}
        </p>
        <Button asChild>
          <a href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <Button 
        variant="ghost" 
        className="mb-6 pl-0"
        onClick={() => navigate('/products')}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to products
      </Button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Product image */}
        <div className="md:w-1/2">
          <div className="bg-white rounded-lg overflow-hidden shadow-md">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158'}
              alt={product.name}
              className="w-full h-auto aspect-square object-cover"
            />
          </div>
        </div>

        {/* Product details */}
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          <div className="flex items-center mb-4 space-x-2">
            <Badge variant="secondary" className="capitalize">
              {product.productType.toLowerCase()}
            </Badge>
            <span className="text-sm text-muted-foreground">Code: {product.code}</span>
          </div>
          
          <div className="text-2xl font-bold text-primary mb-6">
            ${product.price.toFixed(2)}
          </div>
          
          {product.availableQuantity > 0 ? (
            <Badge variant="outline" className="text-green-600 border-green-600 mb-4">
              <Check className="mr-1 h-3 w-3" /> In Stock ({product.availableQuantity} available)
            </Badge>
          ) : (
            <Badge variant="outline" className="text-destructive border-destructive mb-4">
              Out of Stock
            </Badge>
          )}
          
          <p className="text-muted-foreground mb-8">
            This is a high-quality product available at Binary Supermarket. 
            Located in Kimironko, we offer fast delivery to your doorstep.
          </p>
          
          <Separator className="mb-8" />
          
          {/* Quantity selector */}
          {product.availableQuantity > 0 && (
            <div className="mb-8">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border rounded-md">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                    className="h-10 w-10 rounded-none"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={incrementQuantity}
                    disabled={quantity >= product.availableQuantity}
                    className="h-10 w-10 rounded-none"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          {/* Action buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              onClick={handleBuyNow}
              disabled={product.availableQuantity === 0 || buyLoading}
              className="w-full"
              size="lg"
            >
              {buyLoading ? "Processing..." : "Buy Now"}
            </Button>
            
            <Button
              onClick={handleAddToCart}
              disabled={product.availableQuantity === 0 || addToCartLoading}
              variant="secondary"
              className="w-full"
              size="lg"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {addToCartLoading ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
