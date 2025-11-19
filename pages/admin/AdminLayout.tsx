import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { DashboardIcon, OrdersIcon, UsersIcon, PriceTagIcon } from '../../components/icons';
import { useAuth } from '../../context/AuthContext';

const AdminNavLink: React.FC<{ to: string; icon: React.ReactNode; children: React.ReactNode }> = ({ to, icon, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-slate-100'
            }`
        }
    >
        {icon}
        <span>{children}</span>
    </NavLink>
);

const AdminLayout: React.FC = () => {
    const { user } = useAuth();
    
    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start">
            <aside className="w-full lg:w-64 flex-shrink-0 bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-2xl p-4 shadow-lg">
                <div className="mb-6 hidden lg:block">
                     <p className="text-xl font-bold text-slate-100">Admin Panel</p>
                     <p className="text-xs text-slate-400">Welcome, {user?.name}</p>
                </div>
                <nav className="flex flex-row lg:flex-col gap-2">
                    <AdminNavLink to="/admin/dashboard" icon={<DashboardIcon className="w-5 h-5" />}>Dashboard</AdminNavLink>
                    <AdminNavLink to="/admin/orders" icon={<OrdersIcon className="w-5 h-5" />}>Orders</AdminNavLink>
                    <AdminNavLink to="/admin/customers" icon={<UsersIcon className="w-5 h-5" />}>Customers</AdminNavLink>
                    <AdminNavLink to="/admin/pricing" icon={<PriceTagIcon className="w-5 h-5" />}>Pricing</AdminNavLink>
                </nav>
            </aside>
            <div className="flex-grow w-full">
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;
