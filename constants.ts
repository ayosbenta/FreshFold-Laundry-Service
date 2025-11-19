
import { OrderStatus } from './types';

export const ORDER_STATUS_STEPS = [
  OrderStatus.PENDING,
  OrderStatus.PICKUP_ASSIGNED,
  OrderStatus.PICKED_UP,
  OrderStatus.IN_WASHING,
  OrderStatus.DRYING,
  OrderStatus.IRONING,
  OrderStatus.READY_FOR_DELIVERY,
  OrderStatus.ON_THE_WAY,
  OrderStatus.DELIVERED,
];
