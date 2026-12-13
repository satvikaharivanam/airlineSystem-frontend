import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddAirport from "./pages/admin/AddAirport";
import AddAirplane from "./pages/admin/AddAirplane";
import AddFlight from "./pages/admin/AddFlight";
import ViewBookings from "./pages/admin/ViewBookings";
import ViewCustomers from "./pages/admin/ViewCustomers";

import CustomerHome from "./pages/customer/CustomerHome";
import BookFlight from "./pages/customer/BookFlight";
import MyBookings from "./pages/customer/MyBookings";
import Wallet from "./pages/customer/Wallet";
import MyWaitlist from "./pages/customer/MyWaitlist";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/airports" element={<AddAirport />} />
        <Route path="/admin/airplanes" element={<AddAirplane />} />
        <Route path="/admin/flights" element={<AddFlight />} />
        <Route path="/admin/bookings" element={<ViewBookings />} />
        <Route path="/admin/customers" element={<ViewCustomers />} />

        <Route path="/customer" element={<CustomerHome />} />
        <Route
          path="/customer/book/:flightNum"
          element={<BookFlight />}
        />
        <Route path="/customer/bookings" element={<MyBookings />} />
        <Route path="/customer/wallet" element={<Wallet />} />
        <Route path="/customer/waitlist" element={<MyWaitlist />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;