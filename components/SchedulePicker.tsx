
import React from 'react';

interface SchedulePickerProps {
    selectedDate: string;
    onDateChange: (date: string) => void;
    selectedTime: string;
    onTimeChange: (time: string) => void;
}

const timeSlots = ["09:00 - 11:00", "11:00 - 13:00", "13:00 - 15:00", "15:00 - 17:00"];

const SchedulePicker: React.FC<SchedulePickerProps> = ({ selectedDate, onDateChange, selectedTime, onTimeChange }) => {
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="space-y-6">
            <div>
                <label htmlFor="pickup-date" className="block text-sm font-medium text-gray-700 mb-2">
                    Pickup Date
                </label>
                <input
                    type="date"
                    id="pickup-date"
                    value={selectedDate}
                    onChange={(e) => onDateChange(e.target.value)}
                    min={today}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pickup Time Slot
                </label>
                <div className="grid grid-cols-2 gap-4">
                    {timeSlots.map(slot => (
                        <button
                            key={slot}
                            type="button"
                            onClick={() => onTimeChange(slot)}
                            className={`p-4 border rounded-md text-center text-sm font-medium transition-colors
                                ${selectedTime === slot ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:bg-gray-50 border-gray-300'}
                            `}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SchedulePicker;
