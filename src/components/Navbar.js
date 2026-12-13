import React from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-render on route change so login/logout shows up

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("customerName");
    localStorage.removeItem("adminName");
    navigate("/login");
  };

  const link = (to, label, end) => (
    <NavLink to={to} end={end} className={({ isActive }) => (isActive ? "active" : "")}>
      {label}
    </NavLink>
  );

  return (
    <div className="app-nav">
      <Link to="/" className="brand">
        <span className="brand-mark">✈</span>
        SkyBook
      </Link>

      <div className="links">
        {!role && link("/login", "Login")}
        {!role && link("/register", "Register")}

        {role === "CUSTOMER" && link("/customer", "Flights", true)}
        {role === "CUSTOMER" && link("/customer/bookings", "My Bookings")}
        {role === "CUSTOMER" && link("/customer/waitlist", "Waitlist")}
        {role === "CUSTOMER" && link("/customer/wallet", "Wallet")}

        {role === "ADMIN" && link("/admin", "Dashboard", true)}
        {role === "ADMIN" && link("/admin/flights", "Flights")}
        {role === "ADMIN" && link("/admin/bookings", "Bookings")}
        {role === "ADMIN" && link("/admin/analytics", "Analytics")}

        {role && <button className="logout" onClick={logout}>Logout</button>}
      </div>
    </div>
  );
}

export default Navbar;