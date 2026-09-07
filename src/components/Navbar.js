import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div>
        <Link to="/">Airline Reservation</Link>
      </div>
      <div>
        {!role && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        {role === "ADMIN" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/airports">Airports</Link>
            <Link to="/admin/airplanes">Airplanes</Link>
            <Link to="/admin/flights">Flights</Link>
            <Link to="/admin/bookings">Bookings</Link>
            <button onClick={logout}>Logout</button>
          </>
        )}
        {role === "CUSTOMER" && (
          <>
            <Link to="/customer">Flights</Link>
            <Link to="/customer/bookings">My Bookings</Link>
            <Link to="/customer/wallet">Wallet</Link>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
