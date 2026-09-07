import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function AddAirplane() {
  const [airplaneCode, setAirplaneCode] = useState("")
  const [airplaneName, setAirplaneName] = useState("");
  const [airplaneDesc, setAirplaneDesc]  = useState("")
  const [totalSeats, setTotalSeats] = useState("")
  const [economy, setEconomy] = useState("");
  const [business, setBusiness] = useState("");
  const [firstClass, setFirstClass] = useState("");
  const [airplanes, setAirplanes] = useState([]);

  const getAirplanes = () => {
    axios.get(BASE_URL + "/airplanes")
      .then((res) => setAirplanes(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getAirplanes();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

   
    axios.post(BASE_URL + "/airplanes", { airplaneCode,  airplaneName, airplaneDesc, totalSeats, economy, business, firstClass })
      .then(() => {
        setAirplaneCode("")
        setAirplaneName("");
        setAirplaneDesc("")
        setTotalSeats("")
        setEconomy("");
        setBusiness("");
        setFirstClass("");
        getAirplanes();
      })
      .catch((err) => console.log(err));
  };

  const handleDelete = (code) => {
    axios.delete(BASE_URL + "/airplanes/" + code)
      .then(() => getAirplanes())
      .catch((err) => {
        console.log(err);
        alert(err.response ? err.response.data : "Delete failed");
      });
  };

  return (
    <div className="container">
      <h2>Airplanes</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Airplane Code" value={airplaneCode} onChange={(e) => setAirplaneCode(e.target.value)} required />
        <input placeholder="Airplane Name" value={airplaneName} onChange={(e) => setAirplaneName(e.target.value)} required />
        <input placeholder="Airplane Description" value={airplaneDesc} onChange={(e) => setAirplaneDesc(e.target.value)} required />
        <input type="number" placeholder="Total Seats" value={totalSeats} onChange={(e) => setTotalSeats(e.target.value)} required />
        <input type="number" placeholder="Economy Seats" value={economy} onChange={(e) => setEconomy(e.target.value)} required />
        <input type = "number" placeholder="Business Seats" value={business} onChange={(e) => setBusiness(e.target.value)} required />
        <input type = "number" placeholder="First Class Seats" value={firstClass} onChange={(e) => setFirstClass(e.target.value)} required />
        <button type="submit">Add Airplane</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Economy</th>
            <th>Business</th>
            <th>First Class</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {airplanes.map((p) => (
            <tr key={p.airplaneCode}>
              <td>{p.airplaneCode}</td>
              <td>{p.airplaneName}</td>
              <td>{p.economy}</td>
              <td>{p.business}</td>
              <td>{p.firstClass}</td>
              <td><button onClick={() => handleDelete(p.airplaneCode)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AddAirplane;