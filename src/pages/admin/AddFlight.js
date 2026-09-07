import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function AddFlight() {
  const [flightNum, setFlightNum] = useState("");
  const [airplaneCode, setAirplaneCode] = useState("");
  const [sourceAirport, setSourceAirport] = useState("");
  const [destinationAirport, setDestinationAirport] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [durationHours, setDurationHours] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [economyPrice, setEconomyPrice] = useState("");
  const [businessPrice, setBusinessPrice] = useState("");
  const [firstClassPrice, setFirstClassPrice] = useState("");
  const [status, setStatus] = useState("SCHEDULED");

  const [flights, setFlights] = useState([]);
  const [airplanes, setAirplanes] = useState([]);
  const [airports, setAirports] = useState([]);

  useEffect(() => {
    loadFlights();
    loadAirports();
    loadAirplanes();
  }, []);

  const loadFlights = () => {
    axios
      .get(BASE_URL + "/flights")
      .then(res => setFlights(res.data))
      .catch(err => console.log(err));
  };

  const loadAirports = () => {
    axios
      .get(BASE_URL + "/airports")
      .then(res => setAirports(res.data))
      .catch(err => console.log(err));
  };

  const loadAirplanes = () => {
    axios
      .get(BASE_URL + "/airplanes")
      .then(res => setAirplanes(res.data))
      .catch(err => console.log(err));
  };
  // can use localdatetime in the frontend for the date 
  // computes arrivalTime as a "YYYY-MM-DDTHH:mm" string, same format datetime-local uses
  const calculateArrivalTime = () => {

    if (!departureTime) return "";

    const hours = parseInt(durationHours || 0, 10);
    const minutes = parseInt(durationMinutes || 0, 10);

    const departureDate = new Date(departureTime);

    departureDate.setHours(departureDate.getHours() + hours);
    departureDate.setMinutes(departureDate.getMinutes() + minutes);

    const pad = (n) => String(n).padStart(2, "0");

    const yyyy = departureDate.getFullYear();
    const mm = pad(departureDate.getMonth() + 1);
    const dd = pad(departureDate.getDate());
    const hh = pad(departureDate.getHours());
    const min = pad(departureDate.getMinutes());

    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;

  };

  const arrivalTime = calculateArrivalTime();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!departureTime) {
      alert("Please select a departure time");
      return;
    }

    if (!durationHours && !durationMinutes) {
      alert("Please enter a flight duration");
      return;
    }

    const flight = {
      flightNum,
      airplaneCode,
      sourceAirport,
      destinationAirport,
      departureTime,
      arrivalTime,
      economyPrice,
      businessPrice,
      firstClassPrice,
      status
    };

    axios
      .post(BASE_URL + "/flights", flight)
      .then(() => {
        alert("Flight Added");
        loadFlights();
        setFlightNum("");
        setAirplaneCode("");
        setSourceAirport("");
        setDestinationAirport("");
        setDepartureTime("");
        setDurationHours("");
        setDurationMinutes("");
        setEconomyPrice("");
        setBusinessPrice("");
        setFirstClassPrice("");
        setStatus("SCHEDULED");
      })
      .catch(err => console.log(err));
  };

  const handleDelete = (flightNum) => {
    axios
      .delete(BASE_URL + "/flights/" + flightNum)
      .then(() => loadFlights())
      .catch(err => {
        console.log(err);
        alert(err.response ? err.response.data : "Delete failed");
      });
  };

  return (
    <div className="container mt-4">
      <h2>Add Flight</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Flight Number"
          value={flightNum}
          onChange={(e) => setFlightNum(e.target.value)}
        />

        <select
          className="form-select mb-2"
          value={airplaneCode}
          onChange={(e) => setAirplaneCode(e.target.value)}
        >
          <option value="">Select Airplane</option>
          {airplanes.map((plane) => (
            <option
              key={plane.airplaneCode}
              value={plane.airplaneCode}
            >
              {plane.airplaneName}
            </option>
          ))}
        </select>

        <select
          className="form-select mb-2"
          value={sourceAirport}
          onChange={(e) => setSourceAirport(e.target.value)}
        >
          <option value="">Source Airport</option>
          {airports.map((airport) => (
            <option
              key={airport.airportCode}
              value={airport.airportCode}
            >
              {airport.airportName} — {airport.airportLocation}
            </option>
          ))}
        </select>

        <select
          className="form-select mb-2"
          value={destinationAirport}
          onChange={(e) => setDestinationAirport(e.target.value)}
        >
          <option value="">Destination Airport</option>
          {airports.map((airport) => (
            <option
              key={airport.airportCode}
              value={airport.airportCode}
            >
              {airport.airportName} — {airport.airportLocation}
            </option>
          ))}
        </select>

        <label htmlFor="departureTime" className="form-label">
          Departure Time
        </label>
        <input
          type="datetime-local"
          id="departureTime"
          name="departureTime"
          autoComplete="off"
          className="form-control mb-1"
          value={departureTime}
          onChange={(e) => setDepartureTime(e.target.value)}
          required
        />
        {!departureTime && (
          <small className="text-muted d-block mb-2">
            Click the hour/minute portion and type, or use ↑ / ↓ to set the time — don't just click the date.
          </small>
        )}

        <label className="form-label mt-2">
          Flight Duration
        </label>
        <div className="d-flex gap-2 mb-2">
          <input
            type="number"
            min="0"
            className="form-control"
            placeholder="Hours"
            value={durationHours}
            onChange={(e) => setDurationHours(e.target.value)}
          />
          <input
            type="number"
            min="0"
            max="59"
            className="form-control"
            placeholder="Minutes"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
          />
        </div>

        {departureTime && (durationHours || durationMinutes) && (
          <div className="alert alert-secondary py-2">
            Calculated Arrival : {arrivalTime.replace("T", " ")}
          </div>
        )}

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Economy Price"
          value={economyPrice}
          onChange={(e) => setEconomyPrice(e.target.value)}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Business Price"
          value={businessPrice}
          onChange={(e) => setBusinessPrice(e.target.value)}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="First Class Price"
          value={firstClassPrice}
          onChange={(e) => setFirstClassPrice(e.target.value)}
        />

        <select
          className="form-select mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>SCHEDULED</option>
          <option>ON_TIME</option>
          <option>DELAYED</option>
          <option>CANCELLED</option>
          <option>COMPLETED</option>
        </select>

        <button className="btn btn-primary">
          Add Flight
        </button>
      </form>

      <hr />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Flight</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Departure</th>
            <th>Arrival</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight) => (
            <tr key={flight.flightNum}>
              <td>{flight.flightNum}</td>
              <td>{flight.sourceAirport.airportName}</td>
              <td>{flight.destinationAirport.airportName}</td>
              <td>{flight.departureTime}</td>
              <td>{flight.arrivalTime}</td>
              <td>{flight.status}</td>
              <td>
                <button onClick={() => handleDelete(flight.flightNum)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AddFlight;