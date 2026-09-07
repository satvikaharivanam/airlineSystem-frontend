import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function ViewCustomers() {
  const [customers, setCustomers] = useState([]);
  useEffect(() => {
    loadCustomers();
  }, []);
  const loadCustomers = () => {
    axios
      .get(BASE_URL + "/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        Registered Customers
      </h2>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Passport</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.customerId}>
              <td>{customer.customerId}</td>
              <td>{customer.customerName}</td>
              <td>{customer.customerMobile}</td>
              <td>{customer.passport}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewCustomers;