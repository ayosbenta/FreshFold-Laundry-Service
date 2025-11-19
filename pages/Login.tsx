import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserType } from '../types';
import { MOCK_USERS } from '../data';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [userType, setUserType] = useState<UserType>(UserType.CUSTOMER);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (login(email, userType)) {
             switch (userType) {
                case UserType.ADMIN:
                    navigate('/admin/dashboard');
                    break;
                case UserType.STAFF:
                    navigate('/staff/orders');
                    break;
                default:
                    navigate('/history');
                    break;
            }
        } else {
            setError('Invalid credentials for the selected role. Please try again.');
        }
    };

    return (
        <div className="flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-md space-y-8 bg-slate-800/50 backdrop-blur-lg border border-slate-700 p-10 rounded-2xl shadow-2xl">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-100">
                        Sign in to your account
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <div className="rounded-md -space-y-px">
                         <div>
                            <label htmlFor="user-type" className="sr-only">User Type</label>
                            <select
                                id="user-type"
                                value={userType}
                                onChange={(e) => setUserType(e.target.value as UserType)}
                                className="relative block w-full appearance-none rounded-t-md border border-slate-600 bg-slate-700 px-3 py-2 text-slate-100 placeholder-slate-400 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            >
                                <option value={UserType.CUSTOMER}>Customer</option>
                                <option value={UserType.ADMIN}>Admin</option>
                                <option value={UserType.STAFF}>Staff</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="relative block w-full appearance-none rounded-b-md border border-slate-600 bg-slate-700 px-3 py-2 text-slate-100 placeholder-slate-400 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                placeholder="Email address"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
                <div className="text-sm text-center text-slate-400 mt-4 p-4 bg-slate-800 rounded-md border border-slate-700">
                    <h4 className="font-semibold text-slate-200 mb-2">Demo Accounts:</h4>
                    <ul className="space-y-1">
                        <li><strong className="capitalize text-slate-300">{UserType.CUSTOMER}:</strong> {MOCK_USERS.find(u => u.user_type === UserType.CUSTOMER)?.email}</li>
                        <li><strong className="capitalize text-slate-300">{UserType.ADMIN}:</strong> {MOCK_USERS.find(u => u.user_type === UserType.ADMIN)?.email}</li>
                        <li><strong className="capitalize text-slate-300">{UserType.STAFF}:</strong> {MOCK_USERS.find(u => u.user_type === UserType.STAFF)?.email}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Login;