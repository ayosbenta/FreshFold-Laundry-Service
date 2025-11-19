import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { OrderProvider } from './context/OrderContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BookService from './pages/BookService';
import TrackOrder from './pages/TrackOrder';
import Login from './pages/Login';
import Profile from './pages/Profile';
import OrderHistory from './pages/OrderHistory';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminPricing from './pages/admin/AdminPricing';
import StaffOrders from './pages/staff/StaffOrders';
import AdminLayout from './pages/admin/AdminLayout';
import { UserType } from './types';

const PrivateRoute: React.FC<{ children: React.ReactNode; allowedRoles: UserType[] }> = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user || !allowedRoles.includes(user.user_type)) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const HomeRoute: React.FC = () => {
    const { user } = useAuth();
    if (user) {
        switch(user.user_type) {
            case UserType.ADMIN:
                return <Navigate to="/admin/dashboard" replace />;
            case UserType.STAFF:
                return <Navigate to="/staff/orders" replace />;
            case UserType.CUSTOMER:
                return <Navigate to="/history" replace />;
            default:
                return <Home />;
        }
    }
    return <Home />;
};


const AppContent: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
                <Routes>
                    <Route path="/" element={<HomeRoute />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/book" element={<PrivateRoute allowedRoles={[UserType.CUSTOMER]}><BookService /></PrivateRoute>} />
                    <Route path="/track" element={<TrackOrder />} />
                    <Route path="/history" element={<PrivateRoute allowedRoles={[UserType.CUSTOMER]}><OrderHistory /></PrivateRoute>} />
                    <Route path="/profile" element={<PrivateRoute allowedRoles={[UserType.CUSTOMER, UserType.ADMIN, UserType.STAFF]}><Profile /></PrivateRoute>} />
                    
                    {/* Admin Routes */}
                    <Route element={<PrivateRoute allowedRoles={[UserType.ADMIN]}><AdminLayout /></PrivateRoute>}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/orders" element={<AdminOrders />} />
                        <Route path="/admin/customers" element={<AdminCustomers />} />
                        <Route path="/admin/pricing" element={<AdminPricing />} />
                    </Route>
                    
                    {/* Staff Routes */}
                    <Route path="/staff/orders" element={<PrivateRoute allowedRoles={[UserType.STAFF]}><StaffOrders /></PrivateRoute>} />
                    
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};


function App() {
  return (
    <AuthProvider>
        <OrderProvider>
            <HashRouter>
                <AppContent />
            </HashRouter>
        </OrderProvider>
    </AuthProvider>
  );
}

export default App;