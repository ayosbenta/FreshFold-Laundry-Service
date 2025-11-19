import React from 'react';
import { MOCK_USERS } from '../../data';
import { UserType } from '../../types';

const AdminCustomers: React.FC = () => {
    const customers = MOCK_USERS.filter(user => user.user_type === UserType.CUSTOMER);

    return (
        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
            <h1 className="text-2xl font-bold text-slate-100 mb-6">Customer Management</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Address</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {customers.map(customer => (
                            <tr key={customer.user_id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-200">{customer.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{customer.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{customer.phone}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{customer.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminCustomers;