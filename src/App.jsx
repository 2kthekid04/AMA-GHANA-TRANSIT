import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Auth Pages
import AuthPage from './pages/auth/AuthPage';
import PassengerLogin from './pages/auth/PassengerLogin';
import PassengerRegister from './pages/auth/PassengerRegister';
import DriverLogin from './pages/auth/DriverLogin';
import DriverRegister from './pages/auth/DriverRegister';
import StaffLogin from './pages/auth/StaffLogin';

// Layout Components
import Layout from './components/layout/Layout';
import StaffDashboard from './pages/staff/StaffDashboard';
import DriverDashboard from './pages/driver/DriverDashboard';
import PassengerDashboard from './pages/passenger/PassengerDashboard';

// Public Pages
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import PassengerDetailsPage from './pages/PassengerDetailsPage';
import PaymentPage from './pages/PaymentPage';
import ConfirmationPage from './pages/ConfirmationPage';
import OperatorsPage from './pages/OperatorsPage';
import RoutesPage from './pages/RoutesPage';
import AboutPage from './pages/AboutPage';

// Staff Pages
import StaffHome from './pages/staff/StaffHome';
import DriversManagement from './pages/staff/DriversManagement';
import BusManagement from './pages/staff/BusManagement';
import TripManagement from './pages/staff/TripManagement';
import BookingsManagement from './pages/staff/BookingsManagement';
import LiveTracking from './pages/staff/LiveTracking';
import Reports from './pages/staff/Reports';
import StaffSettings from './pages/staff/Settings';

// Driver Pages
import DriverHome from './pages/driver/DriverHome';
import MyTrips from './pages/driver/MyTrips';
import Navigation from './pages/driver/Navigation';
import DriverPassengers from './pages/driver/Passengers';
import Earnings from './pages/driver/Earnings';
import DriverProfile from './pages/driver/DriverProfile';

// Passenger Pages
import PassengerHome from './pages/passenger/PassengerHome';
import MyBookings from './pages/passenger/MyBookings';
import TrackMyBus from './pages/passenger/TrackMyBus';
import SearchBuses from './pages/passenger/SearchBuses';
import PassengerProfile from './pages/passenger/PassengerProfile';

import './App.css';

function App() {
    return (
        <Router>
            <AuthProvider>
                <BookingProvider>
                    <Routes>
                        {/* ===== PUBLIC ROUTES ===== */}
                        <Route path="/" element={<Layout><HomePage /></Layout>} />
                        <Route path="/search" element={<Layout><SearchResultsPage /></Layout>} />
                        <Route path="/seats" element={<Layout><SeatSelectionPage /></Layout>} />
                        <Route path="/passenger-details" element={<Layout><PassengerDetailsPage /></Layout>} />
                        <Route path="/payment" element={<Layout><PaymentPage /></Layout>} />
                        <Route path="/confirmation" element={<Layout><ConfirmationPage /></Layout>} />
                        <Route path="/operators" element={<Layout><OperatorsPage /></Layout>} />
                        <Route path="/routes" element={<Layout><RoutesPage /></Layout>} />
                        <Route path="/about" element={<Layout><AboutPage /></Layout>} />

                        {/* ===== AUTHENTICATION ROUTES ===== */}
                        <Route path="/auth" element={<AuthPage />} />
                        
                        {/* Passenger Auth */}
                        <Route path="/auth/passenger/login" element={<PassengerLogin />} />
                        <Route path="/auth/passenger/register" element={<PassengerRegister />} />
                        
                        {/* Driver Auth */}
                        <Route path="/auth/driver/login" element={<DriverLogin />} />
                        <Route path="/auth/driver/register" element={<DriverRegister />} />
                        
                        {/* Staff Auth */}
                        <Route path="/auth/staff/login" element={<StaffLogin />} />

                        {/* ===== STAFF ROUTES ===== */}
                        <Route 
                            path="/staff" 
                            element={
                                <ProtectedRoute allowedRoles={['staff']}>
                                    <StaffDashboard />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<StaffHome />} />
                            <Route path="drivers" element={<DriversManagement />} />
                            <Route path="buses" element={<BusManagement />} />
                            <Route path="trips" element={<TripManagement />} />
                            <Route path="bookings" element={<BookingsManagement />} />
                            <Route path="live-tracking" element={<LiveTracking />} />
                            <Route path="reports" element={<Reports />} />
                            <Route path="settings" element={<StaffSettings />} />
                        </Route>

                        {/* ===== DRIVER ROUTES ===== */}
                        <Route 
                            path="/driver" 
                            element={
                                <ProtectedRoute allowedRoles={['driver']}>
                                    <DriverDashboard />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<DriverHome />} />
                            <Route path="trips" element={<MyTrips />} />
                            <Route path="navigation" element={<Navigation />} />
                            <Route path="passengers" element={<DriverPassengers />} />
                            <Route path="earnings" element={<Earnings />} />
                            <Route path="profile" element={<DriverProfile />} />
                        </Route>

                        {/* ===== PASSENGER ROUTES ===== */}
                        <Route 
                            path="/passenger" 
                            element={
                                <ProtectedRoute allowedRoles={['passenger']}>
                                    <PassengerDashboard />
                                </ProtectedRoute>
                            }
                        >
                            <Route index element={<PassengerHome />} />
                            <Route path="search" element={<SearchBuses />} />
                            <Route path="bookings" element={<MyBookings />} />
                            <Route path="bookings/:bookingId" element={<MyBookings />} />
                            <Route path="track" element={<TrackMyBus />} />
                            <Route path="track/:bookingId" element={<TrackMyBus />} />
                            <Route path="profile" element={<PassengerProfile />} />
                        </Route>

                        {/* ===== CATCH ALL ===== */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BookingProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;