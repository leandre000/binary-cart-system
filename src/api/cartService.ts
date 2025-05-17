
import apiClient from './apiClient';

export interface CartItem {
  id: number;
  customerId: number;
  productCode: string;
  productName: string;
  productPrice: number;
  quantity: number;
  createdAt: string;
}

export const cartService = {
  getCartItems: async (customerId: number) => {
    const response = await apiClient.get<CartItem[]>(`/cart/${customerId}`);
    return response.data;
  },
  
  addItemToCart: async (customerId: number, productCode: string, quantity: number) => {
    const response = await apiClient.post(`/cart/${customerId}/add`, null, {
      params: { productCode, quantity }
    });
    return response.data;
  },
  
  updateCartItem: async (customerId: number, cartItemId: number, quantity: number) => {
    const response = await apiClient.put(`/cart/${customerId}/update/${cartItemId}`, null, {
      params: { quantity }
    });
    return response.data;
  },
  
  removeCartItem: async (customerId: number, cartItemId: number) => {
    return await apiClient.delete(`/cart/${customerId}/remove/${cartItemId}`);
  },
  
  clearCart: async (customerId: number) => {
    return await apiClient.delete(`/cart/${customerId}/clear`);
  }
};
