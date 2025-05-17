
import React from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import CategorySection from '@/components/home/CategorySection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      
      {/* Additional promotional section */}
      <section className="bg-gradient-to-r from-brand-dark to-brand text-white py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">Delivery to Your Doorstep</h2>
              <p className="text-lg opacity-90 mb-6">
                Enjoy the convenience of having your purchases delivered directly to your home in Kimironko and surrounding areas.
              </p>
              <Button asChild variant="secondary" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <img 
                src="https://images.unsplash.com/photo-1616401784543-0a2e07cea19c?q=80&w=2070" 
                alt="Delivery service" 
                className="rounded-lg shadow-xl max-w-full" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
