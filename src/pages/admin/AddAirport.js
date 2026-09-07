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
    <div className="container">
      <h2>Airports</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Code" value={airportCode} onChange={(e) => setAirportCode(e.target.value)} required />
        <input placeholder="Airport Name" value={airportName} onChange={(e) => setAirportName(e.target.value)} required />
        <input placeholder="Airport Location" value={airportLocation} onChange={(e) => setAirportLocation(e.target.value)} required />
        <input placeholder="Airport Address" value={airportAddress} onChange={(e) => setAirportAddress(e.target.value)} required />
        <button type="submit">Add Airport</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Location</th>
            <th>Address</th>
            <th></th>
          </tr>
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