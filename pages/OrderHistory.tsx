import React from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import OrderCard from '../components/OrderCard';
import { OrderStatus } from '../types';
import { ClipboardListIcon, OrdersIcon, PlusCircleIcon } from '../components/icons';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 flex items-start justify-between shadow-lg">
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
        <div className="p-3 rounded-full bg-slate-700/50 text-indigo-400">
            {icon}
        </div>
    </div>
);


const OrderHistory: React.FC = () => {
    const { getOrdersForCurrentUser } = useOrders();
    const { user } = useAuth();
    const userOrders = getOrdersForCurrentUser();

    const activeOrders = userOrders.filter(o => o.status !== OrderStatus.DELIVERED).length;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-100">My Dashboard</h1>
                <p className="text-slate-400 mt-1">Welcome back, {user?.name}! Here's an overview of your laundry activity.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Active Orders" value={activeOrders} icon={<ClipboardListIcon className="h-6 w-6" />} />
                <StatCard title="Total Orders" value={userOrders.length} icon={<OrdersIcon className="h-6 w-6" />} />
                
                <Link to="/book" className="bg-indigo-600 hover:bg-indigo-500 text-white p-6 rounded-2xl shadow-lg flex items-center justify-center text-lg font-bold transition-all duration-300 transform hover:scale-105">
                    <PlusCircleIcon className="h-6 w-6 mr-2" />
                    Book New Service
                </Link>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold text-slate-100 mb-4">Recent Orders</h2>
                {userOrders.length > 0 ? (
                    <div className="space-y-6">
                        {userOrders.map(order => (
                            <OrderCard key={order.order_id} order={order} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center bg-slate-800/50 backdrop-blur-lg border border-slate-700 p-10 rounded-2xl shadow-lg">
                        <p className="text-slate-400">You haven't placed any orders yet.</p>
                        <Link to="/book" className="mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg">
                            Book Your First Service
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistory;