
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, ShoppingBag } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="banner-gradient text-white p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                <User size={40} />
              </div>
            </div>
            <h1 className="text-2xl font-bold">{user.firstname}</h1>
            <p className="opacity-90">{user.email}</p>
          </div>
          
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-4">Account Information</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{user.firstname}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Customer ID</p>
                <p className="font-medium">{user.id}</p>
              </div>
            </div>
            
            <div className="mt-8 space-y-4">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => navigate('/orders')}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                View Order History
              </Button>
              
              <Button 
                variant="destructive"
                className="w-full justify-start"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
