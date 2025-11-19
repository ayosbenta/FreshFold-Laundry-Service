
import React from 'react';
import { ServicePrice } from '../types';

interface PriceTableProps {
    prices: ServicePrice[];
}

const PriceTable: React.FC<PriceTableProps> = ({ prices }) => {
    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Service
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Price per Kilo
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Additional Fees
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {prices.map((service) => (
                        <tr key={service.service_id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {service.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {service.price_per_kilo > 0 ? `$${service.price_per_kilo.toFixed(2)}` : 'N/A'}
                            </td>
                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {service.extra_fees.length > 0 ? service.extra_fees.map(fee => `${fee.name} ($${fee.amount.toFixed(2)})`).join(', ') : 'None'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PriceTable;
