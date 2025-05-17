
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, productService } from '@/api/productService';
import ProductCard from '@/components/products/ProductCard';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState('');

  // Product types
  const productTypes = ['GROCERIES', 'ELECTRONICS', 'CLOTHING', 'HOUSEHOLD', 'BEAUTY'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const allProducts = await productService.getAllProducts();
        setProducts(allProducts);
        setFilteredProducts(allProducts);
        
        // Set the initial price range based on the actual products
        if (allProducts.length > 0) {
          const minPrice = Math.floor(Math.min(...allProducts.map(p => p.price)));
          const maxPrice = Math.ceil(Math.max(...allProducts.map(p => p.price)));
          setPriceRange([minPrice, maxPrice]);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Apply filters whenever the filter states change
  useEffect(() => {
    if (products.length === 0) return;

    let filtered = [...products];

    // Apply search filter
    if (searchTerm) {
      const normalizedSearchTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(normalizedSearchTerm) || 
        product.code.toLowerCase().includes(normalizedSearchTerm)
      );
    }

    // Apply type filter
    if (selectedType) {
      filtered = filtered.filter(product => product.productType === selectedType);
    }

    // Apply price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Apply sorting
    if (sortBy) {
      switch (sortBy) {
        case 'price_asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'name_asc':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name_desc':
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
      }
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedType, priceRange, sortBy]);

  // Update URL search parameters when type changes
  useEffect(() => {
    if (selectedType) {
      searchParams.set('type', selectedType);
    } else {
      searchParams.delete('type');
    }
    setSearchParams(searchParams);
  }, [selectedType, searchParams, setSearchParams]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('');
    const maxPrice = Math.ceil(Math.max(...products.map(p => p.price)));
    setPriceRange([0, maxPrice]);
    setSortBy('');
  };

  const renderFilterBadges = () => {
    const badges = [];
    
    if (selectedType) {
      badges.push(
        <Badge 
          key="type" 
          variant="outline"
          className="mr-2 mb-2"
          onClick={() => setSelectedType('')}
        >
          {selectedType.toLowerCase()} ✕
        </Badge>
      );
    }
    
    if (searchTerm) {
      badges.push(
        <Badge 
          key="search" 
          variant="outline"
          className="mr-2 mb-2"
          onClick={() => setSearchTerm('')}
        >
          Search: {searchTerm} ✕
        </Badge>
      );
    }
    
    return badges.length > 0 ? (
      <div className="flex flex-wrap items-center mt-4">
        <span className="text-sm mr-2 text-muted-foreground">Active filters:</span>
        {badges}
        {badges.length > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearFilters}
            className="text-xs h-7"
          >
            Clear all
          </Button>
        )}
      </div>
    ) : null;
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-6">Products</h1>
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Our Products</h1>
      
      {/* Search and filter controls - desktop */}
      <div className="mb-8 hidden md:block">
        <div className="flex items-center gap-4">
          {/* Search input */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Product type filter */}
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Product Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Types</SelectItem>
              {productTypes.map(type => (
                <SelectItem key={type} value={type}>{type.charAt(0) + type.slice(1).toLowerCase()}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {/* Sort by */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Default</SelectItem>
              <SelectItem value="price_asc">Price: Low to High</SelectItem>
              <SelectItem value="price_desc">Price: High to Low</SelectItem>
              <SelectItem value="name_asc">Name: A to Z</SelectItem>
              <SelectItem value="name_desc">Name: Z to A</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {renderFilterBadges()}
      </div>
      
      {/* Mobile filter button */}
      <div className="md:hidden mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <SlidersHorizontal size={18} />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <h3 className="text-lg font-semibold mb-4">Filters</h3>
              <Separator className="mb-4" />
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Product Type</label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Types</SelectItem>
                      {productTypes.map(type => (
                        <SelectItem key={type} value={type}>{type.charAt(0) + type.slice(1).toLowerCase()}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Price Range</label>
                  <div className="px-1">
                    <Slider
                      value={priceRange}
                      min={0}
                      max={Math.max(...products.map(p => p.price), 1000)}
                      step={1}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                      className="my-6"
                    />
                    <div className="flex items-center justify-between text-sm">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Default" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Default</SelectItem>
                      <SelectItem value="price_asc">Price: Low to High</SelectItem>
                      <SelectItem value="price_desc">Price: High to Low</SelectItem>
                      <SelectItem value="name_asc">Name: A to Z</SelectItem>
                      <SelectItem value="name_desc">Name: Z to A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button onClick={clearFilters} variant="outline" className="w-full">
                  Reset Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        {renderFilterBadges()}
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md h-80 animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2 w-1/2"></div>
                <div className="h-8 bg-gray-200 rounded mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.code} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl">No products found matching your criteria.</p>
          <Button onClick={clearFilters} variant="link" className="mt-4">
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default Products;
