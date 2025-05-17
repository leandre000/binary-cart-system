
import apiClient from './apiClient';

export interface Product {
  code: string;
  name: string;
  productType: string;
  price: number;
  inDate: string;
  imageUrl: string;
  availableQuantity: number;
}

export interface QuantityOperation {
  productCode: string;
  quantity: number;
  operation: 'IN' | 'OUT';
}

export const productService = {
  getAllProducts: async () => {
    const response = await apiClient.get<Product[]>('/products/all');
    return response.data;
  },
  
  getProductByCode: async (code: string) => {
    const response = await apiClient.get<Product>(`/products/${code}`);
    return response.data;
  },
  
  createProduct: async (product: Omit<Product, 'inDate' | 'availableQuantity'>) => {
    const response = await apiClient.post<Product>('/products', product);
    return response.data;
  },
  
  updateProduct: async (code: string, product: Partial<Omit<Product, 'code' | 'inDate' | 'availableQuantity'>>) => {
    const response = await apiClient.put<Product>(`/products/${code}`, product);
    return response.data;
  },
  
  deleteProduct: async (code: string) => {
    return await apiClient.delete(`/products/${code}`);
  },
  
  getQuantitiesForProduct: async (code: string) => {
    const response = await apiClient.get(`/quantities/product/${code}`);
    return response.data;
  },
  
  addQuantity: async (data: QuantityOperation) => {
    const response = await apiClient.post('/quantities/add', data);
    return response.data;
  },
  
  removeQuantity: async (data: QuantityOperation) => {
    const response = await apiClient.post('/quantities/remove', data);
    return response.data;
  },
  
  getAvailableQuantity: async (code: string) => {
    const response = await apiClient.get(`/quantities/available/${code}`);
    return response.data;
  }
};
