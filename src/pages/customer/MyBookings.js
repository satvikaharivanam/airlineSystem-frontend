import React, { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import { BASE_URL } from "../../config";

function MyBookings() {

  const [bookings, setBookings] = useState([]);

  const customerName = localStorage.getItem("customerName");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {

    axios
      .get(
        BASE_URL +
        "/customer/bookings/" +
        customerName
      )
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));

  };

  const handleCancel = (bookingId) => {

    if (!window.confirm("Cancel this booking? The ticket price will be refunded to your wallet.")) {
      return;
    }
    axios
      .delete(BASE_URL + "/customer/bookings/" + bookingId + "/" + customerName)
      .then((res) => {
        alert("Ticket Cancelled. The ticket price is refunded");
        loadBookings();
      })
      .catch((err) => {
        console.log(err);
        alert(err.response ? err.response.data : "Cancellation failed");
      });

  };

  const downloadTicket = (booking) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Flight Ticket", 20, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text("Booking #" + booking.bookingId, 20, 28);
    doc.setDrawColor(200);
    doc.line(20, 32, 190, 32);
    let y = 44;
    const lineGap = 8;

    doc.setFontSize(12);
    doc.setTextColor(0);

    const addRow = (label, value) => {
      doc.setFont(undefined, "bold");
      doc.text(label, 20, y);
      doc.setFont(undefined, "normal");
      doc.text(String(value), 70, y);
      y += lineGap;
    };

    addRow("Passenger :", booking.customer.customerName);
    addRow("Flight No :", booking.flight.flightNum);
    addRow("From :", booking.flight.sourceAirport.airportName);
    addRow("To :", booking.flight.destinationAirport.airportName);
    addRow("Departure :", booking.flight.departureTime);
    addRow("Arrival :", booking.flight.arrivalTime);
    addRow("Seat :", booking.seat.seatNumber);
    addRow("Seat Class :", booking.seat.seatClass);
    addRow("Booking Date :", booking.bookingData);

    doc.setDrawColor(200);
    doc.line(20, y + 2, 190, y + 2);

    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Please carry a valid photo ID along with this ticket.", 20, y + 12);

    doc.save("Ticket_" + booking.flight.flightNum + "_" + booking.bookingId + ".pdf");

  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found.
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            className="card shadow mb-3"
            key={booking.bookingId}
          >
            <div className="card-body">
              <h5>
                Booking #{booking.bookingId}
              </h5>
              <p>
                <strong>Flight :</strong>
                {" "}
                {booking.flight.flightNum}
              </p>
              <p>
                <strong>Route :</strong>
                {" "}
                {booking.flight.sourceAirport.airportName}
                {" → "}
                {booking.flight.destinationAirport.airportName}
              </p>
              <p>
                <strong>Seat :</strong>
                {" "}
                {booking.seat.seatNumber}
              </p>
              <p>
                <strong>Seat Class :</strong>
                {" "}
                {booking.seat.seatClass}
              </p>
              <p>
                <strong>Booking Date :</strong>
                {" "}
                {booking.bookingData}
              </p>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-primary"
                  onClick={() => downloadTicket(booking)}
                >
                  Download Ticket
                </button>
                <br />
                <br />
                <button
                  className="btn btn-outline-danger"
                  onClick={() => handleCancel(booking.bookingId)}
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;