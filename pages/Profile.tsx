
import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="text-center">Please log in to view your profile.</div>;
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">My Profile</h1>
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <span className="font-semibold text-gray-600">Name:</span>
                    <span className="md:col-span-2 text-gray-800">{user.name}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <span className="font-semibold text-gray-600">Email:</span>
                    <span className="md:col-span-2 text-gray-800">{user.email}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <span className="font-semibold text-gray-600">Phone:</span>
                    <span className="md:col-span-2 text-gray-800">{user.phone}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <span className="font-semibold text-gray-600">Address:</span>
                    <span className="md:col-span-2 text-gray-800">{user.address}</span>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <span className="font-semibold text-gray-600">Role:</span>
                    <span className="md:col-span-2 text-gray-800 capitalize">{user.user_type}</span>
                </div>
            </div>
            <div className="mt-8 pt-4 border-t">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors">
                    Edit Profile
                </button>
            </div>
        </div>
    );
};

export default Profile;
