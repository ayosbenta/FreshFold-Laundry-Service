
import { User, Order, ServicePrice, UserType, ServiceType, OrderStatus, PaymentStatus } from './types';

export const MOCK_USERS: User[] = [
  { user_id: 'cust1', name: 'John Doe', email: 'john.doe@example.com', user_type: UserType.CUSTOMER, phone: '555-1234', address: '123 Main St, Anytown, USA' },
  { user_id: 'cust2', name: 'Jane Smith', email: 'jane.smith@example.com', user_type: UserType.CUSTOMER, phone: '555-5678', address: '456 Oak Ave, Anytown, USA' },
  { user_id: 'admin1', name: 'Admin User', email: 'admin@freshfold.com', user_type: UserType.ADMIN, phone: '555-0000', address: '1 Admin Plaza, Anytown, USA' },
  { user_id: 'staff1', name: 'Mike Rider', email: 'mike.rider@freshfold.com', user_type: UserType.STAFF, phone: '555-1111', address: 'Staff Quarters, Anytown, USA' },
];

export const MOCK_PRICING: ServicePrice[] = [
    { service_id: 's1', name: ServiceType.WASH_FOLD, price_per_kilo: 2.50, extra_fees: [] },
    { service_id: 's2', name: ServiceType.WASH_IRON, price_per_kilo: 4.00, extra_fees: [] },
    { service_id: 's3', name: ServiceType.DRY_CLEAN, price_per_kilo: 7.00, extra_fees: [] },
    { service_id: 's4', name: ServiceType.EXPRESS, price_per_kilo: 0, extra_fees: [{ name: 'Express Fee', amount: 10.00 }] },
];

export const MOCK_ORDERS: Order[] = [
  { 
    order_id: 'ORD1001', 
    customer_id: 'cust1', 
    service_type: ServiceType.WASH_FOLD, 
    kilos: 5, 
    notes: 'Please use hypoallergenic detergent.', 
    pickup_schedule: new Date('2024-07-28T10:00:00Z'), 
    delivery_schedule: new Date('2024-07-29T17:00:00Z'), 
    price_total: 12.50, 
    status: OrderStatus.DELIVERED, 
    assigned_staff_id: 'staff1', 
    payment_status: PaymentStatus.PAID,
    created_at: new Date('2024-07-27T10:00:00Z')
  },
  { 
    order_id: 'ORD1002', 
    customer_id: 'cust2', 
    service_type: ServiceType.WASH_IRON, 
    kilos: 8, 
    notes: 'Extra starch on collars.', 
    pickup_schedule: new Date('2024-07-29T11:00:00Z'), 
    delivery_schedule: new Date('2024-07-30T18:00:00Z'), 
    price_total: 32.00, 
    status: OrderStatus.IN_WASHING, 
    assigned_staff_id: 'staff1', 
    payment_status: PaymentStatus.UNPAID,
    created_at: new Date('2024-07-28T11:00:00Z')
  },
  { 
    order_id: 'ORD1003', 
    customer_id: 'cust1', 
    service_type: ServiceType.DRY_CLEAN, 
    kilos: 3, 
    notes: 'Handle silk shirt with care.', 
    pickup_schedule: new Date('2024-07-30T09:00:00Z'), 
    delivery_schedule: new Date('2024-08-01T16:00:00Z'), 
    price_total: 21.00, 
    status: OrderStatus.PICKED_UP, 
    assigned_staff_id: 'staff1', 
    payment_status: PaymentStatus.PAID,
    created_at: new Date('2024-07-29T09:00:00Z')
  },
    { 
    order_id: 'ORD1004', 
    customer_id: 'cust2', 
    service_type: ServiceType.WASH_FOLD, 
    kilos: 10, 
    notes: '', 
    pickup_schedule: new Date('2024-07-30T14:00:00Z'), 
    delivery_schedule: new Date('2024-07-31T19:00:00Z'), 
    price_total: 25.00, 
    status: OrderStatus.PENDING, 
    payment_status: PaymentStatus.UNPAID,
    created_at: new Date('2024-07-30T14:00:00Z')
  },
];
