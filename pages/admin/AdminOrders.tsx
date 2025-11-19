import React from 'react';
import { useOrders } from '../../context/OrderContext';
import { MOCK_USERS } from '../../data';
import { OrderStatus } from '../../types';
import { ORDER_STATUS_STEPS } from '../../constants';

const AdminOrders: React.FC = () => {
    const { orders, updateOrderStatus } = useOrders();

    const getCustomerName = (customerId: string) => {
        return MOCK_USERS.find(user => user.user_id === customerId)?.name || 'Unknown';
    };

    return (
        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
            <h1 className="text-2xl font-bold text-slate-100 mb-6">Manage All Orders</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Order ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Service</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Pickup Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {orders.map(order => (
                            <tr key={order.order_id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-200">{order.order_id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{getCustomerName(order.customer_id)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{order.service_type}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">${order.price_total.toFixed(2)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateOrderStatus(order.order_id, e.target.value as OrderStatus)}
                                        className="w-full rounded-md border-slate-600 bg-slate-700 text-slate-200 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50"
                                    >
                                        {ORDER_STATUS_STEPS.map(status => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{order.pickup_schedule.toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;