
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="banner-gradient text-white py-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">About Binary Supermarket</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Your trusted shopping destination in Kimironko, Gasabo district, dedicated to providing quality products and exceptional service.
          </p>
        </div>
      </div>
      
      {/* Our story */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-lg mb-4">
                Binary Supermarket was established in 2020 with a vision to transform the shopping experience in Kimironko sector. 
                We started as a small store with limited products, but with our dedication to quality and customer satisfaction, we quickly grew to become one of the most trusted supermarkets in the area.
              </p>
              <p className="text-lg">
                Our online shopping platform is the latest addition to our services, designed to make shopping more convenient for our valued customers. 
                We believe in embracing technology to enhance customer experience while maintaining our commitment to quality and personal service.
              </p>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=2070" 
                alt="Binary Supermarket Store" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Our values */}
      <section className="py-16 px-6 bg-muted">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality</h3>
              <p className="text-muted-foreground">
                We are committed to providing only the highest quality products to our customers.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Value</h3>
              <p className="text-muted-foreground">
                We believe in offering fair prices without compromising on quality or service.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Service</h3>
              <p className="text-muted-foreground">
                Our customers are at the heart of everything we do, and we strive to exceed their expectations.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Visit us section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Visit Us</h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Kimironko Sector, Gasabo District, Kigali, Rwanda</span>
                </li>
                <li className="flex items-center">
                  <Phone className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                  <span>+250 7XX XXX XXX</span>
                </li>
                <li className="flex items-center">
                  <Mail className="mr-3 h-5 w-5 text-primary flex-shrink-0" />
                  <span>info@binarysupermarket.com</span>
                </li>
                <li className="flex items-start">
                  <Clock className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Opening Hours:</p>
                    <p>Monday - Saturday: 8:00 AM - 9:00 PM</p>
                    <p>Sunday: 9:00 AM - 6:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-md h-64 md:h-auto">
              {/* This would be a map in a real application */}
              <div className="w-full h-full flex items-center justify-center bg-gray-300">
                <span className="text-muted-foreground">Map location placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
