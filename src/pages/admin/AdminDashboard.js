import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const items = [
    { to: "/admin/analytics", icon: "📊", title: "Analytics", sub: "Revenue, routes and top customers", tint: "#e0e7ff" },
    { to: "/admin/flights", icon: "✈️", title: "Flights", sub: "Schedule and remove flights", tint: "#ffedd5" },
    { to: "/admin/airplanes", icon: "🛩️", title: "Airplanes", sub: "Fleet and seat capacity", tint: "#dbeafe" },
    { to: "/admin/airports", icon: "🏢", title: "Airports", sub: "Codes, cities and addresses", tint: "#ccfbf1" },
    { to: "/admin/bookings", icon: "🎫", title: "Bookings", sub: "Every ticket sold", tint: "#ffe4e6" },
    { to: "/admin/customers", icon: "👥", title: "Customers", sub: "Registered passengers", tint: "#ede9fe" },
  ];

  return (
    <div className="container">

      <div className="admin-head">
        <h2>Admin dashboard</h2>
        <p>Manage flights, fleet and bookings from one place.</p>
      </div>

      <div className="row g-4 mb-5">
        {items.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.to}>
            <Link to={item.to} className="dash-tile">
              <div className="dash-icon" style={{ "--tint": item.tint }}>{item.icon}</div>
              <div>
                <div className="title">{item.title}</div>
                <div className="sub">{item.sub}</div>
              </div>
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminDashboard;