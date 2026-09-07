import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";

function BookFlight() {

  const { flightNum } = useParams();
  const navigate = useNavigate();

  const [flight, setFlight] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [error, setError] = useState("");

  const [waitlistClass, setWaitlistClass] = useState("ECONOMY");
  const [waitlistMsg, setWaitlistMsg] = useState("");

  const customerName = localStorage.getItem("customerName");

  useEffect(() => {
    loadFlight();
    loadSeats();
  }, []);

  const loadFlight = () => {

    axios
      .get(BASE_URL + "/customer/flights")
      .then((res) => {
        const f = res.data.find(
          x => x.flightNum === flightNum
        );
        setFlight(f);
      })
      .catch((err) => console.log(err));

  };

  const loadSeats = () => {
    axios
      .get(
        BASE_URL +
        "/customer/flights/" +
        flightNum +
        "/seats"
      )
      .then((res) => {
        const availableSeats = res.data.filter(
          (seat) => seat.status === "AVAILABLE"
        );
        setSeats(availableSeats);
      })
      .catch((err) => console.log(err));

  };

  const handleBook = (e) => {
    e.preventDefault();
    if (selectedSeat === "") {
      setError("Please select a seat");
      return;
    }
    axios
      .post(
        BASE_URL +
        "/customer/book/" +
        customerName +
        "/" +
        selectedSeat
      )
      .then((res) => {
        alert(res.data);
        navigate("/customer/bookings");
      })
      .catch((err) => {
        console.log(err);
        if (err.response)
          setError(err.response.data);
        else
          setError("Booking Failed");
      });

  };

  const handleJoinWaitlist = (e) => {
    e.preventDefault();
    axios
      .post(
        BASE_URL +
        "/customer/waitlist/" +
        customerName +
        "/" +
        flightNum +
        "/" +
        waitlistClass
      )
      .then((res) => {
        setWaitlistMsg(res.data);
      })
      .catch((err) => {
        console.log(err);
        setWaitlistMsg("Could not join waiting list");
      });
  };

  if (flight == null)
    return (
      <div className="container mt-5">
        <h3>Loading Flight...</h3>
      </div>
    );

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-body">
          <h2 className="mb-3">
            Book Flight
          </h2>
          <h4>{flight.flightNum}</h4>
          <hr />
          <p>
            <strong>From :</strong>{" "}
            {flight.sourceAirport.airportName}
          </p>
          <p>
            <strong>To :</strong>{" "}
            {flight.destinationAirport.airportName}
          </p>
          <p>
            <strong>Departure :</strong>{" "}
            {flight.departureTime}
          </p>
          <p>
            <strong>Arrival :</strong>{" "}
            {flight.arrivalTime}
          </p>
          <p>
            <strong>Status :</strong>{" "}
            {flight.status}
          </p>
          <hr />
          <h5>Select Seat</h5>
          {seats.length === 0 ? (
            <div className="alert alert-warning">
              No seats currently available on this flight.
            </div>
          ) : (
            <select
              className="form-select mb-3"
              value={selectedSeat}
              onChange={(e) =>
                setSelectedSeat(e.target.value)
              }
            >
              <option value="">
                Choose Seat
              </option>
              {seats.map((seat) => (
                <option
                  key={seat.seatId}
                  value={seat.seatId}
                >
                  {seat.seatNumber}
                  {" | "}
                  {seat.seatClass}
                  {" | "}
                  {seat.status}

                </option>
              ))}
            </select>
          )}
          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}
          {seats.length > 0 && (
            <button
              className="btn btn-success w-100 mb-4"
              onClick={handleBook}
            >
              Confirm Booking
            </button>
          )}
          <hr />
          <h5>Not Available? Join the Waiting List</h5>
          <select
            className="form-select mb-3"
            value={waitlistClass}
            onChange={(e) => setWaitlistClass(e.target.value)}
          >
            <option value="ECONOMY">Economy</option>
            <option value="BUSINESS">Business</option>
            <option value="FIRST">First Class</option>
          </select>
          {waitlistMsg && (
            <div className="alert alert-info">
              {waitlistMsg}
            </div>
          )}
          <button
            className="btn btn-outline-secondary w-100"
            onClick={handleJoinWaitlist}
          >
            Join Waiting List
          </button>
        </div>
      </div>
    </div>

  );

}

export default BookFlight;