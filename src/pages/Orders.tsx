
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Purchase, purchaseService } from '@/api/purchaseService';
import { formatDistance } from 'date-fns';

const Orders: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate('/login', { state: { from: '/orders' } });
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const purchaseHistory = await purchaseService.getPurchaseHistory(user.id);
        setOrders(purchaseHistory);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load order history. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Your Orders</h1>
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6">Your Orders</h1>
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6">
          {error}
        </div>
        <Button asChild variant="outline">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go back to Homepage
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-6" />
          <h2 className="text-2xl font-bold mb-4">No Orders Yet</h2>
          <p className="text-muted-foreground mb-8">
            You haven't placed any orders yet. Start shopping to see your orders here.
          </p>
          <Button asChild>
            <Link to="/products">
              Browse Products
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="p-6 border-b">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Placed {formatDistance(new Date(order.purchaseDate), new Date(), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">
                      ${order.total.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden mr-4 flex items-center justify-center">
                    {order.productCode === 'P001' ? (
                      <img
                        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150"
                        alt={order.productName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="text-muted-foreground" />
                    )}
                  </div>
                  
                  <div className="flex-grow">
                    <Link 
                      to={`/product/${order.productCode}`}
                      className="font-medium hover:text-primary"
                    >
                      {order.productName}
                    </Link>
                    <div className="flex flex-wrap gap-x-8 gap-y-2 mt-2 text-sm text-muted-foreground">
                      <div>Quantity: {order.quantity}</div>
                      <div>Unit Price: ${(order.total / order.quantity).toFixed(2)}</div>
                      <div>Product Code: {order.productCode}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
