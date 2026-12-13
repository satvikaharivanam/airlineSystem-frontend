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
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">🛩️ Airplanes</h2>

      <div className="card p-4 mb-4">
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="row g-2">
            <div className="col-md-4"><input className="form-control" placeholder="Airplane Code" value={airplaneCode} onChange={(e) => setAirplaneCode(e.target.value)} required /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Airplane Name" value={airplaneName} onChange={(e) => setAirplaneName(e.target.value)} required /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Description" value={airplaneDesc} onChange={(e) => setAirplaneDesc(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" type="number" placeholder="Total Seats" value={totalSeats} onChange={(e) => setTotalSeats(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" type="number" placeholder="Economy" value={economy} onChange={(e) => setEconomy(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" type="number" placeholder="Business" value={business} onChange={(e) => setBusiness(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control" type="number" placeholder="First Class" value={firstClass} onChange={(e) => setFirstClass(e.target.value)} required /></div>
          </div>
          <button type="submit" className="btn btn-primary mt-2">Add Airplane</button>
        </form>
      </div>

      <table className="table">
        <thead>
          <tr><th>Code</th><th>Name</th><th>Economy</th><th>Business</th><th>First</th><th></th></tr>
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