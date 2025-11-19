import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserType } from '../types';
import { LaundryIcon, MenuIcon, XIcon } from './icons';

const NavLink: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => (
    <Link to={to} onClick={onClick} className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
        {children}
    </Link>
);

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const closeMenu = () => setIsOpen(false);

    const renderNavLinks = () => {
        if (!user) {
            return (
                <>
                    <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
                </>
            );
        }

        switch (user.user_type) {
            case UserType.CUSTOMER:
                return (
                    <>
                        <NavLink to="/book" onClick={closeMenu}>Book Service</NavLink>
                        <NavLink to="/history" onClick={closeMenu}>Dashboard</NavLink>
                        <NavLink to="/track" onClick={closeMenu}>Track Order</NavLink>
                        <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
                    </>
                );
            case UserType.ADMIN:
                return (
                    <>
                        <NavLink to="/admin/dashboard" onClick={closeMenu}>Dashboard</NavLink>
                        <NavLink to="/admin/orders" onClick={closeMenu}>Orders</NavLink>
                        <NavLink to="/admin/customers" onClick={closeMenu}>Customers</NavLink>
                        <NavLink to="/admin/pricing" onClick={closeMenu}>Pricing</NavLink>
                    </>
                );
            case UserType.STAFF:
                return (
                    <>
                        <NavLink to="/staff/orders" onClick={closeMenu}>My Dashboard</NavLink>
                        <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <nav className="bg-slate-900/70 backdrop-blur-md sticky top-0 z-50 border-b border-slate-700/50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                           <LaundryIcon className="h-8 w-8 text-indigo-400" />
                           <span className="font-bold text-xl text-slate-100">FreshFold</span>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-4">
                            {renderNavLinks()}
                            {user && (
                               <button onClick={handleLogout} className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                  Logout
                               </button>
                            )}
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-slate-900/95">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {renderNavLinks()}
                    </div>
                    {user && (
                        <div className="pt-4 pb-3 border-t border-slate-700">
                           <div className="px-5">
                                <button onClick={() => { handleLogout(); closeMenu(); }} className="w-full text-left bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                  Logout
                               </button>
                           </div>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;