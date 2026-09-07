import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="container mt-5">

      <h2 className="mb-4 text-center">Admin Dashboard</h2>
      <div className="row justify-content-center g-3">
        <div className="col-md-4">
          <Link to="/admin/airports" className="text-decoration-none">
            <button className="btn btn-primary btn-lg w-100 py-4">
              ✈️ Manage Airports
            </button>
          </Link>
        </div>
        <br />
        <div className="col-md-4">
          <Link to="/admin/airplanes" className="text-decoration-none">
            <button className="btn btn-success btn-lg w-100 py-4">
              🛩️ Manage Airplanes
            </button>
          </Link>
        </div>
        <br />
        <div className="col-md-4">
          <Link to="/admin/flights" className="text-decoration-none">
            <button className="btn btn-warning btn-lg w-100 py-4">
              🕐 Manage Flights
            </button>
          </Link>
        </div>
        <br />
        <div className="col-md-4">
          <Link to="/admin/bookings" className="text-decoration-none">
            <button className="btn btn-info btn-lg w-100 py-4">
              📋 View All Bookings
            </button>
          </Link>
        </div>
        <br />
        <div className="col-md-4">
          <Link to="/admin/customers" className="text-decoration-none">
            <button className="btn btn-secondary btn-lg w-100 py-4">
              👥 View Customers
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;