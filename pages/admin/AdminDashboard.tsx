import React from 'react';
import { useOrders } from '../../context/OrderContext';
import { MOCK_USERS } from '../../data';
import { OrderStatus, UserType } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { OrdersIcon, RevenueIcon, UsersIcon } from '../../components/icons';

const COLORS = ['#4f46e5', '#14b8a6', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6'];

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 flex items-center shadow-lg">
        <div className="p-3 rounded-full bg-slate-700/50 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const { orders } = useOrders();
    
    const totalRevenue = orders.reduce((acc, order) => acc + order.price_total, 0);
    const totalOrders = orders.length;
    const totalCustomers = MOCK_USERS.filter(u => u.user_type === UserType.CUSTOMER).length;

    const ordersByStatus = orders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
    }, {} as Record<OrderStatus, number>);
    
    const pieChartData = Object.entries(ordersByStatus).map(([name, value]) => ({ name, value }));
    
    const dailyBookings = orders.reduce((acc, order) => {
        const date = order.created_at.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        acc[date] = (acc[date] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const barChartData = Object.entries(dailyBookings).map(([name, value]) => ({ name, bookings: value })).slice(-7);
    
    const recentOrders = [...orders].sort((a, b) => b.created_at.getTime() - a.created_at.getTime()).slice(0, 5);
    const getCustomerName = (customerId: string) => MOCK_USERS.find(user => user.user_id === customerId)?.name || 'Unknown';


    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-100">Dashboard Overview</h1>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={<RevenueIcon className="h-6 w-6 text-teal-400" />} />
                <StatCard title="Total Orders" value={totalOrders} icon={<OrdersIcon className="h-6 w-6 text-sky-400" />} />
                <StatCard title="Total Customers" value={totalCustomers} icon={<UsersIcon className="h-6 w-6 text-violet-400" />} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-slate-100">Daily Bookings</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} />
                            <YAxis tick={{ fill: '#94a3b8' }} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                            <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                            <Bar dataKey="bookings" fill="#4f46e5" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-slate-100">Orders by Status</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={pieChartData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name">
                                {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                <h2 className="text-xl font-semibold mb-4 text-slate-100">Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="border-b border-slate-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Order ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Customer</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {recentOrders.map(order => (
                                <tr key={order.order_id}>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-200">{order.order_id}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{getCustomerName(order.customer_id)}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === 'Delivered' ? 'bg-teal-500/20 text-teal-300' : 'bg-amber-500/20 text-amber-300'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-300">${order.price_total.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;