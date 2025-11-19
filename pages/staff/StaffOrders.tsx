import React from 'react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { MOCK_USERS } from '../../data';
import { OrderStatus } from '../../types';
import { ORDER_STATUS_STEPS } from '../../constants';
import { ClipboardListIcon, OrdersIcon } from '../../components/icons';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 flex items-start justify-between shadow-lg">
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
        <div className="p-3 rounded-full bg-slate-700/50">
            {icon}
        </div>
    </div>
);

const StaffOrders: React.FC = () => {
    const { user } = useAuth();
    const { orders, updateOrderStatus } = useOrders();

    const assignedOrders = user ? orders.filter(o => o.assigned_staff_id === user.user_id).sort((a,b) => a.pickup_schedule.getTime() - b.pickup_schedule.getTime()) : [];
    
    const pendingPickups = assignedOrders.filter(o => o.status === OrderStatus.PICKUP_ASSIGNED || o.status === OrderStatus.PENDING).length;

    const getCustomer = (customerId: string) => {
        return MOCK_USERS.find(u => u.user_id === customerId);
    };

    return (
        <div className="space-y-8">
            <div>
                 <h1 className="text-3xl font-bold text-slate-100">My Dashboard</h1>
                 <p className="text-slate-400 mt-1">Here are your assigned tasks for today, {user?.name}.</p>
            </div>
            
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard title="Total Assigned Orders" value={assignedOrders.length} icon={<OrdersIcon className="h-6 w-6 text-indigo-400" />} />
                <StatCard title="Pending Pickups" value={pendingPickups} icon={<ClipboardListIcon className="h-6 w-6 text-amber-400" />} />
            </div>

            <div>
                <h2 className="text-2xl font-bold text-slate-100 mb-4">Your Tasks</h2>
                 {assignedOrders.length > 0 ? (
                    <div className="space-y-6">
                        {assignedOrders.map(order => {
                            const customer = getCustomer(order.customer_id);
                            return (
                            <div key={order.order_id} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-100">{order.order_id}</h2>
                                        <p className="text-slate-300">Service: {order.service_type}</p>
                                    </div>
                                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-sky-500/20 text-sky-300">
                                        {order.status}
                                    </span>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-700">
                                    <h3 className="font-semibold text-slate-200 mb-2">Customer Details</h3>
                                    <p className="text-sm text-slate-400"><strong>Name:</strong> {customer?.name}</p>
                                    <p className="text-sm text-slate-400"><strong>Address:</strong> {customer?.address}</p>
                                    <p className="text-sm text-slate-400"><strong>Phone:</strong> {customer?.phone}</p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-700">
                                    <h3 className="font-semibold text-slate-200 mb-2">Schedule</h3>
                                    <p className="text-sm text-slate-400"><strong>Pickup:</strong> {order.pickup_schedule.toLocaleString()}</p>
                                </div>
                                 <div className="mt-4 pt-4 border-t border-slate-700">
                                    <label htmlFor={`status-${order.order_id}`} className="block text-sm font-medium text-slate-300 mb-1">Update Status</label>
                                    <select
                                        id={`status-${order.order_id}`}
                                        value={order.status}
                                        onChange={(e) => updateOrderStatus(order.order_id, e.target.value as OrderStatus)}
                                        className="w-full sm:w-auto rounded-md border-slate-600 bg-slate-700 text-slate-200 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50"
                                    >
                                        {ORDER_STATUS_STEPS.map(status => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )})}
                    </div>
                ) : (
                    <div className="text-center bg-slate-800/50 backdrop-blur-lg border border-slate-700 p-10 rounded-2xl shadow-lg">
                        <p className="text-slate-400">You have no orders assigned to you at the moment.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffOrders;