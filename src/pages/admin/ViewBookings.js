import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    loadBookings();
  }, []);
  const loadBookings = () => {
    axios
      .get(BASE_URL + "/admin/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
  };
  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        All Bookings
      </h2>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer</th>
            <th>Flight</th>
            <th>Seat</th>
            <th>Seat Class</th>
            <th>Booking Date</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.bookingId}>
              <td>{booking.bookingId}</td>
              <td>
                {booking.customer.customerName}
              </td>
              <td>
                {booking.flight.flightNum}
              </td>
              <td>
                {booking.seat.seatNumber}
              </td>
              <td>
                {booking.seat.seatClass}
              </td>
              <td>
                {booking.bookingData}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewBookings;