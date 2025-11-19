
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { MOCK_PRICING } from '../data';
import { OrderStatus, PaymentStatus, ServiceType } from '../types';
import SchedulePicker from '../components/SchedulePicker';

const BookService: React.FC = () => {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
    const [kilos, setKilos] = useState(5);
    const [notes, setNotes] = useState('');
    const [pickupDate, setPickupDate] = useState('');
    const [pickupTime, setPickupTime] = useState('');
    const [error, setError] = useState('');

    const { addOrder } = useOrders();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const calculatePrice = () => {
        if (!selectedService) return 0;
        const servicePrice = MOCK_PRICING.find(p => p.name === selectedService);
        if(!servicePrice) return 0;

        let total = servicePrice.price_per_kilo * kilos;
        servicePrice.extra_fees.forEach(fee => total += fee.amount);
        return total;
    };

    const handleNext = () => {
        setError('');
        if (step === 1 && !selectedService) {
            setError("Please select a service type.");
            return;
        }
        if (step === 2 && kilos <= 0) {
            setError("Please enter a valid weight (kilos).");
            return;
        }
        if (step === 3 && (!pickupDate || !pickupTime)) {
            setError("Please select a pickup date and time.");
            return;
        }
        if (step < 4) {
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = () => {
        if (!user || !selectedService || !pickupDate || !pickupTime) {
            setError("An unexpected error occurred. Please try again.");
            return;
        }

        const pickupDateTime = new Date(`${pickupDate}T${pickupTime.split(' - ')[0]}:00`);

        addOrder({
            customer_id: user.user_id,
            service_type: selectedService,
            kilos: kilos,
            notes: notes,
            pickup_schedule: pickupDateTime,
            delivery_schedule: new Date(pickupDateTime.getTime() + 48 * 60 * 60 * 1000), // Mock delivery 48h later
            price_total: calculatePrice(),
            status: OrderStatus.PENDING,
            payment_status: PaymentStatus.UNPAID,
        });

        navigate('/history');
    };
    
    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 text-center">Choose a Service</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {MOCK_PRICING.map(service => (
                                <button
                                    key={service.service_id}
                                    onClick={() => setSelectedService(service.name)}
                                    className={`p-6 border rounded-lg text-left transition-all duration-200 ${selectedService === service.name ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500' : 'border-gray-300 hover:border-blue-400'}`}
                                >
                                    <h3 className="font-bold text-lg">{service.name}</h3>
                                    <p className="text-sm text-gray-600">
                                        {service.price_per_kilo > 0 ? `$${service.price_per_kilo.toFixed(2)} / kg` : `Base fee: $${service.extra_fees[0]?.amount.toFixed(2) || '0.00'}`}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 text-center">Laundry Details</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="kilos" className="block text-sm font-medium text-gray-700">Estimated Weight (kg)</label>
                                <input type="number" id="kilos" value={kilos} onChange={e => setKilos(parseInt(e.target.value, 10))} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Special Instructions</label>
                                <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="e.g., Use hypoallergenic detergent, extra starch..."></textarea>
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 text-center">Schedule Pickup</h2>
                        <SchedulePicker selectedDate={pickupDate} onDateChange={setPickupDate} selectedTime={pickupTime} onTimeChange={setPickupTime} />
                    </div>
                );
            case 4:
                return (
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 text-center">Confirm Your Order</h2>
                        <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                            <p><strong>Service:</strong> {selectedService}</p>
                            <p><strong>Weight:</strong> {kilos} kg</p>
                            <p><strong>Pickup Date:</strong> {pickupDate}</p>
                            <p><strong>Pickup Time:</strong> {pickupTime}</p>
                            <p><strong>Notes:</strong> {notes || 'None'}</p>
                            <p className="text-xl font-bold border-t pt-3 mt-3"><strong>Estimated Total:</strong> ${calculatePrice().toFixed(2)}</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };
    
    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
            <div className="mb-8">
                 <div className="relative pt-1">
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                        <div style={{ width: `${(step / 4) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"></div>
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-center text-gray-800">Book a Service</h1>
            </div>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            
            <div className="min-h-[300px]">
                {renderStep()}
            </div>

            <div className="flex justify-between mt-8">
                {step > 1 ? (
                    <button onClick={handleBack} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">
                        Back
                    </button>
                ) : <div />}
                
                {step < 4 ? (
                    <button onClick={handleNext} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Next
                    </button>
                ) : (
                    <button onClick={handleSubmit} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                        Confirm Booking
                    </button>
                )}
            </div>
        </div>
    );
};

export default BookService;
