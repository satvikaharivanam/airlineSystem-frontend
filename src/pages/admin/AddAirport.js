import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function AddAirport() {
  const [airportCode, setAirportCode] = useState("");
  const [airportName, setAirportName] = useState("");
  const [airportLocation, setAirportLocation] = useState("");
  const [airportAddress, setAirportAddress] = useState("");
  const [airports, setAirports] = useState([]);

  const getAirports = () => {
    axios.get(BASE_URL + "/airports")
      .then((res) => setAirports(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getAirports();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(BASE_URL + "/airports", {airportCode, airportName, airportLocation, airportAddress })
      .then(() => {
        setAirportCode("");
        setAirportName("");
        setAirportLocation("");
        setAirportAddress("");
        getAirports();
      })
      .catch((err) => console.log(err));
  };

  const handleDelete = (code) => {
    axios.delete(BASE_URL + "/airports/" + code)
      .then(() => getAirports())
      .catch((err) => {
        console.log(err);
        alert(err.response ? err.response.data : "Delete failed");
      });
  };

    return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">🏢 Airports</h2>

      <div className="card p-4 mb-4">
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="row g-2">
            <div className="col-md-3"><input className="form-control" placeholder="Code" value={airportCode} onChange={(e) => setAirportCode(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" placeholder="Airport Name" value={airportName} onChange={(e) => setAirportName(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" placeholder="Location" value={airportLocation} onChange={(e) => setAirportLocation(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" placeholder="Address" value={airportAddress} onChange={(e) => setAirportAddress(e.target.value)} required /></div>
          </div>
          <button type="submit" className="btn btn-primary mt-2">Add Airport</button>
        </form>
      </div>

      <table className="table">
        <thead>
          <tr><th>Code</th><th>Name</th><th>Location</th><th>Address</th><th></th></tr>
        </thead>
        <tbody>
          {airports.map((a) => (
            <tr key={a.airportCode}>
              <td>{a.airportCode}</td>
              <td>{a.airportName}</td>
              <td>{a.airportLocation}</td>
              <td>{a.airportAddress}</td>
              <td><button onClick={() => handleDelete(a.airportCode)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AddAirport;