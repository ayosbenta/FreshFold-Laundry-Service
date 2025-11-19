
export enum UserType {
  CUSTOMER = 'customer',
  ADMIN = 'admin',
  STAFF = 'staff',
}

export interface User {
  user_id: string;
  name: string;
  email: string;
  user_type: UserType;
  phone: string;
  address: string;
}

export enum ServiceType {
  WASH_FOLD = 'Wash & Fold',
  WASH_IRON = 'Wash & Iron',
  DRY_CLEAN = 'Dry Clean',
  EXPRESS = 'Express Service',
}

export enum OrderStatus {
  PENDING = 'Pending',
  PICKUP_ASSIGNED = 'Pickup Assigned',
  PICKED_UP = 'Picked Up',
  IN_WASHING = 'In Washing',
  DRYING = 'Drying',
  IRONING = 'Ironing',
  READY_FOR_DELIVERY = 'Ready for Delivery',
  ON_THE_WAY = 'On the Way',
  DELIVERED = 'Delivered',
}

export enum PaymentStatus {
  PAID = 'Paid',
  UNPAID = 'Unpaid',
}

export interface Order {
  order_id: string;
  customer_id: string;
  service_type: ServiceType;
  kilos: number;
  notes: string;
  pickup_schedule: Date;
  delivery_schedule: Date;
  price_total: number;
  status: OrderStatus;
  assigned_staff_id?: string;
  payment_status: PaymentStatus;
  created_at: Date;
}

export interface ServicePrice {
  service_id: string;
  name: ServiceType;
  price_per_kilo: number;
  extra_fees: { name: string; amount: number }[];
}
