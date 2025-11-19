import React, { useState } from 'react';
import { MOCK_PRICING } from '../../data';
import { ServicePrice } from '../../types';
import PriceTable from '../../components/PriceTable';

const AdminPricing: React.FC = () => {
    const [prices, setPrices] = useState<ServicePrice[]>(MOCK_PRICING);
    // In a real app, you would have state and handlers to edit prices
    // For this mock, we just display the price table.

    return (
        <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                <h1 className="text-2xl font-bold text-slate-100 mb-6">Pricing Management</h1>
                <PriceTable prices={prices} />
            </div>
             <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 shadow-lg">
                <h2 className="text-xl font-semibold mb-4 text-slate-100">Edit Prices</h2>
                <p className="text-slate-400">Price editing functionality would be implemented here in a full application.</p>
                <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed" disabled>
                    Save Changes
                </button>
            </div>
        </div>
    );
};

export default AdminPricing;