import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRICING } from '../data';
import PriceTable from '../components/PriceTable';

const Home: React.FC = () => {
    return (
        <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center bg-slate-800/50 backdrop-blur-lg border border-slate-700 py-20 rounded-3xl shadow-2xl">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100 mb-4">
                        Quality Laundry Service, Delivered.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                        Spend less time on chores and more time on what you love. We'll pick up, clean, and deliver your laundry right to your door.
                    </p>
                    <Link
                        to="/book"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg"
                    >
                        Schedule a Pickup
                    </Link>
                </div>
            </section>

            {/* How It Works Section */}
            <section>
                <h2 className="text-3xl font-bold text-center text-slate-100 mb-12">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-6">
                        <div className="bg-slate-800 border border-slate-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-indigo-400">1</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-slate-100">Book Online</h3>
                        <p className="text-slate-400">Choose your service and schedule a convenient pickup time in just a few clicks.</p>
                    </div>
                    <div className="p-6">
                        <div className="bg-slate-800 border border-slate-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-indigo-400">2</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-slate-100">We Collect</h3>
                        <p className="text-slate-400">Our friendly rider will pick up your laundry from your doorstep at the scheduled time.</p>
                    </div>
                    <div className="p-6">
                        <div className="bg-slate-800 border border-slate-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-indigo-400">3</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-slate-100">We Deliver</h3>
                        <p className="text-slate-400">Enjoy fresh, clean, and perfectly folded laundry delivered back to you.</p>
                    </div>
                </div>
            </section>
            
            {/* Pricing Section */}
            <section>
                <h2 className="text-3xl font-bold text-center text-slate-100 mb-8">Our Pricing</h2>
                <div className="max-w-4xl mx-auto">
                   <PriceTable prices={MOCK_PRICING} />
                </div>
            </section>
        </div>
    );
};

export default Home;