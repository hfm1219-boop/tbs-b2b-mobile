/**
 * TBS B2B API Client Placeholder
 * Preparado para consumir /b2b/* en el futuro.
 */

import { MOCK_PRODUCTS, INITIAL_MOCK_ORDERS, MOCK_USER, Order, Product } from './mockData';

// Sesión local para pedidos mock durante la vida de la app
let sessionOrders: Order[] = [...INITIAL_MOCK_ORDERS];

export const tbsApi = {
  loginB2B: async (payload: any) => {
    console.log('API: loginB2B', payload);
    
    // Validación básica simulada
    if (!payload.email || !payload.password) {
      throw new Error('Email y contraseña son obligatorios');
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token',
          user: MOCK_USER
        });
      }, 1000);
    });
  },

  getCurrentCustomer: async () => {
    return MOCK_USER;
  },

  listProducts: async (params?: any) => {
    return new Promise<Product[]>((resolve) => {
      setTimeout(() => {
        resolve(MOCK_PRODUCTS);
      }, 500);
    });
  },

  getProductDetail: async (productId: string) => {
    return new Promise<Product>((resolve, reject) => {
      setTimeout(() => {
        const product = MOCK_PRODUCTS.find(p => p.id === productId);
        if (product) resolve(product);
        else reject(new Error('Producto no encontrado'));
      }, 300);
    });
  },

  createOrder: async (payload: any) => {
    return new Promise<Order>((resolve) => {
      setTimeout(() => {
        const newOrder: Order = {
          id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
          orderNumber: `TBS-2024-${Math.floor(Math.random() * 900) + 100}`,
          date: new Date().toISOString().split('T')[0],
          status: 'recibido',
          total: payload.total,
          itemsCount: payload.items.reduce((acc: number, item: any) => acc + item.quantity, 0),
          items: payload.items,
          history: [
            { status: 'recibido', date: new Date().toLocaleString() }
          ]
        };
        sessionOrders = [newOrder, ...sessionOrders];
        resolve(newOrder);
      }, 1000);
    });
  },

  listOrders: async () => {
    return new Promise<Order[]>((resolve) => {
      setTimeout(() => {
        resolve(sessionOrders);
      }, 500);
    });
  },

  getOrderDetail: async (orderId: string) => {
    return new Promise<Order>((resolve, reject) => {
      setTimeout(() => {
        const order = sessionOrders.find(o => o.id === orderId);
        if (order) resolve(order);
        else reject(new Error('Pedido no encontrado'));
      }, 300);
    });
  },
};
