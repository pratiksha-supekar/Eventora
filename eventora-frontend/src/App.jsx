
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import MyBookings from "./pages/MyBookings";
import Payment from "./pages/Payment";

import AdminDashboard from "./pages/AdminDashboard";
import ManageEvents from "./pages/ManageEvents";
import ManageVenues from "./pages/ManageVenues";
import ManageCategories from "./pages/ManageCategories";
import ManageBookings from "./pages/ManageBookings";
import ManageUsers from "./pages/ManageUsers";

import MyOrganizerApplications from "./pages/MyOrganizerApplications";
import ManageOrganizerApplications from "./pages/ManageOrganizerApplications";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRoute from "./components/RoleBasedRoute";

import { AuthProvider } from "./context/AuthContext";

function App() {

    return (
        <AuthProvider>
            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/events"
                        element={
                            <ProtectedRoute>
                                <Events />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/my-bookings"
                        element={
                            <ProtectedRoute>
                                <MyBookings />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/payment/:bookingId"
                        element={
                            <ProtectedRoute>
                                <Payment />
                            </ProtectedRoute>
                        }
                    />

                    {/* USER and ORGANIZER application history */}

                    <Route
                        path="/organizer-applications"
                        element={
                            <RoleBasedRoute
                                allowedRoles={["USER", "ORGANIZER"]}
                            >
                                <MyOrganizerApplications />
                            </RoleBasedRoute>
                        }
                    />

                    {/* ADMIN dashboard */}

                    <Route
                        path="/admin"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <AdminDashboard />
                            </RoleBasedRoute>
                        }
                    />

                    {/* ADMIN and ORGANIZER event management */}

                    <Route
                        path="/admin/events"
                        element={
                            <RoleBasedRoute
                                allowedRoles={["ADMIN", "ORGANIZER"]}
                            >
                                <ManageEvents />
                            </RoleBasedRoute>
                        }
                    />

                    {/* ADMIN-only pages */}

                    <Route
                        path="/admin/users"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <ManageUsers />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="/admin/bookings"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <ManageBookings />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="/admin/categories"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <ManageCategories />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="/admin/venues"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <ManageVenues />
                            </RoleBasedRoute>
                        }
                    />

                    <Route
                        path="/admin/organizer-applications"
                        element={
                            <RoleBasedRoute allowedRoles={["ADMIN"]}>
                                <ManageOrganizerApplications />
                            </RoleBasedRoute>
                        }
                    />

                </Routes>

            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
