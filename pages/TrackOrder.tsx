
import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { Order } from '../types';
import StatusTracker from '../components/StatusTracker';

const TrackOrder: React.FC = () => {
    const [orderId, setOrderId] = useState('');
    const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
    const [error, setError] = useState('');
    const { findOrderById } = useOrders();

    const handleTrackOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setTrackedOrder(null);
        if (!orderId) {
            setError('Please enter an order ID.');
            return;
        }
        const foundOrder = findOrderById(orderId.trim());
        if (foundOrder) {
            setTrackedOrder(foundOrder);
        } else {
            setError('Order not found. Please check the ID and try again.');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Track Your Order</h1>
                <form onSubmit={handleTrackOrder} className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="text"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="Enter your Order ID (e.g., ORD1001)"
                        className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition-colors"
                    >
                        Track
                    </button>
                </form>
                {error && <p className="text-red-500 text-center mt-4">{error}</p>}
            </div>

            {trackedOrder && (
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-semibold mb-2">Order Details for #{trackedOrder.order_id}</h2>
                    <p className="text-gray-600 mb-6">Current status: <span className="font-bold text-blue-600">{trackedOrder.status}</span></p>
                    <StatusTracker currentStatus={trackedOrder.status} />
                </div>
            )}
        </div>
    );
};

export default TrackOrder;
