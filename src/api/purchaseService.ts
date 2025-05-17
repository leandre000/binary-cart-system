
import apiClient from './apiClient';

export interface Purchase {
  id: number;
  customerId: number;
  customerName: string;
  productCode: string;
  productName: string;
  quantity: number;
  total: number;
  purchaseDate: string;
}

export const purchaseService = {
  getPurchaseHistory: async (customerId: number) => {
    const response = await apiClient.get<Purchase[]>(`/purchases/${customerId}`);
    return response.data;
  },
  
  buyProductDirectly: async (customerId: number, productCode: string, quantity: number) => {
    const response = await apiClient.post<Purchase>(
      `/purchases/${customerId}/buy`,
      null,
      { params: { productCode, quantity } }
    );
    return response.data;
  },
  
  checkoutCart: async (customerId: number) => {
    const response = await apiClient.post<Purchase[]>(`/purchases/${customerId}/checkout`);
    return response.data;
  }
};
