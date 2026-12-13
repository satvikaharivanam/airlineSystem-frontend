import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BASE_URL } from "../../config";

function CustomerHome() {

  const [flights, setFlights] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  useEffect(() => {
    axios
      .get(BASE_URL + "/customer/flights")
      .then((res) => setFlights(res.data))
      .catch((err) => console.log(err));
  }, []);

  const matches = (airport, text) =>
    (airport.airportCode + " " + airport.airportName + " " + airport.airportLocation)
      .toLowerCase()
      .includes(text.toLowerCase());

  const visible = flights.filter(
    (f) => matches(f.sourceAirport, from) && matches(f.destinationAirport, to)
  );

  const timeOf = (t) => (t ? t.slice(11, 16) : "");
  const dateOf = (t) => (t ? t.slice(0, 10) : "");

  const duration = (dep, arr) => {
    const mins = Math.round((new Date(arr) - new Date(dep)) / 60000);
    if (!mins || mins < 0) return "";
    return Math.floor(mins / 60) + "h " + (mins % 60) + "m";
  };

  return (
    <div>

      <div className="hero">
        <div className="container">
          <h1>Where to next?</h1>
          <p>Pick a flight, choose your seat, pay from your wallet.</p>
        </div>
      </div>

      <div className="container">

        <div className="search-bar">
          <input
            className="form-control"
            placeholder="From (city, airport or code)"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <span className="swap">✈</span>
          <input
            className="form-control"
            placeholder="To (city, airport or code)"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <div className="result-count">
          {visible.length} flight{visible.length !== 1 ? "s" : ""} available
        </div>

        <div className="row g-4 mb-5">
          {visible.map((flight) => (
            <div className="col-lg-6" key={flight.flightNum}>
              <div className="pass">

                <div className="pass-main">
                  <div className="pass-top">
                    <span className="flight-no">{flight.flightNum}</span>
                    <span className={"pill st-" + flight.status}>{flight.status}</span>
                  </div>

                  <div className="pass-route">
                    <div className="pass-city">
                      <div className="code">{flight.sourceAirport.airportCode}</div>
                      <div className="place">{flight.sourceAirport.airportLocation}</div>
                      <div className="time">{timeOf(flight.departureTime)}</div>
                      <div className="date">{dateOf(flight.departureTime)}</div>
                    </div>

                    <div className="pass-mid">
                      {duration(flight.departureTime, flight.arrivalTime)}
                      <div className="track"></div>
                      Non-stop
                    </div>

                    <div className="pass-city text-end">
                      <div className="code">{flight.destinationAirport.airportCode}</div>
                      <div className="place">{flight.destinationAirport.airportLocation}</div>
                      <div className="time">{timeOf(flight.arrivalTime)}</div>
                      <div className="date">{dateOf(flight.arrivalTime)}</div>
                    </div>
                  </div>
                </div>

                <div className="pass-stub">
                  <div>
                    <div className="fare"><span>Economy</span><strong>₹{flight.economyPrice}</strong></div>
                    <div className="fare"><span>Business</span><strong>₹{flight.businessPrice}</strong></div>
                    <div className="fare"><span>First</span><strong>₹{flight.firstClassPrice}</strong></div>
                  </div>
                  <Link to={"/customer/book/" + flight.flightNum}>
                    <button className="btn btn-primary w-100 mt-3">Book</button>
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default CustomerHome;