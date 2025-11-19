
import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { Order, OrderStatus, ServiceType } from '../types';
import { MOCK_ORDERS } from '../data';
import { useAuth } from './AuthContext';

interface OrderContextType {
  orders: Order[];
  getOrdersForCurrentUser: () => Order[];
  findOrderById: (id: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addOrder: (newOrder: Omit<Order, 'order_id' | 'created_at'>) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const { user } = useAuth();

  const getOrdersForCurrentUser = useCallback(() => {
    if (!user) return [];
    return orders.filter(order => order.customer_id === user.user_id).sort((a,b) => b.created_at.getTime() - a.created_at.getTime());
  }, [user, orders]);
  
  const findOrderById = useCallback((id: string) => {
    return orders.find(order => order.order_id === id);
  }, [orders]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.order_id === orderId ? { ...order, status } : order
      )
    );
  }, []);
  
  const addOrder = useCallback((newOrderData: Omit<Order, 'order_id' | 'created_at'>) => {
      const order: Order = {
          ...newOrderData,
          order_id: `ORD${Math.floor(Math.random() * 9000) + 1000}`,
          created_at: new Date(),
      };
      setOrders(prev => [order, ...prev]);
  }, []);

  return (
    <OrderContext.Provider value={{ orders, getOrdersForCurrentUser, findOrderById, updateOrderStatus, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
