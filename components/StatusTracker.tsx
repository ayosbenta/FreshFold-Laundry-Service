
import React from 'react';
import { ORDER_STATUS_STEPS } from '../constants';
import { OrderStatus } from '../types';
import { CheckCircleIcon } from './icons';

interface StatusTrackerProps {
    currentStatus: OrderStatus;
}

const StatusTracker: React.FC<StatusTrackerProps> = ({ currentStatus }) => {
    const currentIndex = ORDER_STATUS_STEPS.indexOf(currentStatus);

    return (
        <div className="w-full max-w-md mx-auto">
            <ol className="relative border-l border-gray-200">
                {ORDER_STATUS_STEPS.map((status, index) => {
                    const isActive = index === currentIndex;
                    const isCompleted = index < currentIndex;
                    
                    return (
                        <li key={status} className="mb-10 ml-6">
                            <span className={`absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-8 ring-white
                                ${isCompleted ? 'bg-green-500' : isActive ? 'bg-blue-500' : 'bg-gray-300'}`}>
                                {isCompleted ? (
                                    <CheckCircleIcon className="w-5 h-5 text-white" />
                                ) : (
                                    <span className={`w-3 h-3 rounded-full ${isActive ? 'bg-white' : 'bg-gray-500'}`}></span>
                                )}
                            </span>
                            <h3 className={`font-semibold ${isCompleted || isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                                {status}
                            </h3>
                            {isActive && <p className="text-sm text-blue-600">Current Status</p>}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

export default StatusTracker;
