import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BASE_URL } from "../../config";

function CustomerHome() {
  const [flights, setFlights] = useState([]);
  useEffect(() => {
    loadFlights();
  }, []);
  const loadFlights = () => {
    axios
      .get(BASE_URL + "/customer/flights")
      .then((res) => setFlights(res.data))
      .catch((err) => console.log(err));

  };
  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Flights</h2>
      <div className="row">
        {flights.map((flight) => (
          <div
            className="col-md-4 mb-4"
            key={flight.flightNum}
          >
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">
                  {flight.flightNum}
                </h5>
                <p>
                  <strong>Route:</strong><br />
                  {flight.sourceAirport.airportName}
                  {" → "}
                  {flight.destinationAirport.airportName}
                </p>
                <p>
                  <strong>Departure:</strong><br />
                  {flight.departureTime}
                </p>
                <p>
                  <strong>Arrival:</strong><br />
                  {flight.arrivalTime}
                </p>
                <p>
                  <strong>Status:</strong>
                  {" "}
                  {flight.status}
                </p>
                <p>
                  Economy : ₹{flight.economyPrice}
                </p>
                <p>
                  Business : ₹{flight.businessPrice}
                </p>
                <p>
                  First Class : ₹{flight.firstClassPrice}
                </p>
                <Link
                  to={"/customer/book/" + flight.flightNum}
                >
                  <button className="btn btn-primary w-100">
                    Book Flight
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerHome;