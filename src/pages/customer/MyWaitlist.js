import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function MyWaitlist() {

  const customerName = localStorage.getItem("customerName");

  const [waitlist, setWaitlist] = useState([]);

  useEffect(() => {
    loadWaitlist();
  }, []);

  const loadWaitlist = () => {
    axios
      .get(BASE_URL + "/customer/waitlist/" + customerName)
      .then((res) => setWaitlist(res.data))
      .catch((err) => console.log(err));
  };

  const handleLeave = (waitingId) => {
    axios
      .delete(BASE_URL + "/customer/waitlist/" + waitingId)
      .then(() => loadWaitlist())
      .catch((err) => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Waiting List</h2>
      {waitlist.length === 0 ? (
        <div className="alert alert-info">
          You're not on any waiting lists.
        </div>
      ) : (
        waitlist.map((entry) => (
          <div className="card shadow mb-3" key={entry.waitingId}>
            <div className="card-body">
              <p>
                <strong>Flight :</strong>{" "}
                {entry.flight.flightNum}
              </p>
              <p>
                <strong>Route :</strong>{" "}
                {entry.flight.sourceAirport.airportName}
                {" → "}
                {entry.flight.destinationAirport.airportName}
              </p>
              <p>
                <strong>Seat Class :</strong>{" "}
                {entry.seatClass}
              </p>
              <p>
                <strong>Requested :</strong>{" "}
                {entry.requestTime}
              </p>
              <button
                className="btn btn-outline-danger"
                onClick={() => handleLeave(entry.waitingId)}
              >
                Leave Waiting List
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );

}

export default MyWaitlist;