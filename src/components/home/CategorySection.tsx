
import React from 'react';
import { Link } from 'react-router-dom';

interface Category {
  type: string;
  name: string;
  icon: string;
  description: string;
}

const categories: Category[] = [
  {
    type: 'GROCERIES',
    name: 'Groceries',
    icon: 'https://images.unsplash.com/photo-1573246123716-6b1782bfc499?q=80&w=2060',
    description: 'Fresh food & pantry items'
  },
  {
    type: 'ELECTRONICS',
    name: 'Electronics',
    icon: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1964',
    description: 'Gadgets & appliances'
  },
  {
    type: 'HOUSEHOLD',
    name: 'Household',
    icon: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069',
    description: 'Home essentials'
  },
  {
    type: 'BEAUTY',
    name: 'Beauty & Health',
    icon: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=2069',
    description: 'Personal care products'
  }
];

const CategorySection: React.FC = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Shop by Category</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our wide range of products available in different categories
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link 
              key={category.type} 
              to={`/products?type=${category.type}`}
              className="group"
            >
              <div className="bg-background rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={category.icon} 
                    alt={category.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
