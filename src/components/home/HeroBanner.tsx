
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HeroBanner: React.FC = () => {
  return (
    <div className="banner-gradient text-white py-20 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Shop Online with Binary Supermarket
          </h1>
          <p className="text-lg md:text-xl mb-6 opacity-90 max-w-lg">
            Your one-stop shopping solution in Kimironko. Quality products delivered to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img 
            src="https://images.unsplash.com/photo-1580913428023-02c695666d61?q=80&w=2070" 
            alt="Binary Supermarket" 
            className="rounded-lg shadow-lg max-w-full max-h-96 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
