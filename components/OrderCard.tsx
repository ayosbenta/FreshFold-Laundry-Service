import React from 'react';
import { Order } from '../types';
import { CalendarIcon, ClockIcon, StatusIcon } from './icons';

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Delivered':
            return 'bg-teal-500/20 text-teal-300';
        case 'Pending':
        case 'Pickup Assigned':
            return 'bg-amber-500/20 text-amber-300';
        case 'On the Way':
        case 'Ready for Delivery':
            return 'bg-sky-500/20 text-sky-300';
        case 'Cancelled':
            return 'bg-red-500/20 text-red-300';
        default:
            return 'bg-indigo-500/20 text-indigo-300';
    }
};


const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    return (
        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-100">{order.service_type}</h3>
                    <p className="text-sm text-slate-400">ID: {order.order_id}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                    {order.status}
                </span>
            </div>
            <div className="mt-4 border-t border-slate-700 pt-4 space-y-3 text-sm">
                <div className="flex justify-between items-center text-slate-300">
                    <span className="flex items-center gap-2 text-slate-400">
                        <CalendarIcon className="w-4 h-4" />
                        Pickup
                    </span>
                    <span>{order.pickup_schedule.toLocaleDateString()} at {order.pickup_schedule.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                    <span className="flex items-center gap-2 text-slate-400">
                        <StatusIcon className="w-4 h-4" />
                        Payment
                    </span>
                    <span className={`font-medium ${order.payment_status === 'Paid' ? 'text-teal-400' : 'text-amber-400'}`}>{order.payment_status}</span>
                </div>
                <div className="flex justify-between items-center text-slate-100 font-bold text-base pt-2">
                    <span>Total</span>
                    <span>${order.price_total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default OrderCard;