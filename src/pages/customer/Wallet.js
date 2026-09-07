import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

function Wallet() {

  const customerName = localStorage.getItem("customerName");

  const [walletExists, setWalletExists] = useState(null); // null = checking
  const [wallet, setWallet] = useState(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    checkWallet();
  }, []);

  const checkWallet = () => {
    axios
      .get(BASE_URL + "/customer/wallet/" + customerName + "/exists")
      .then((res) => {
        setWalletExists(res.data);
        if (res.data) loadWallet();
      })
      .catch((err) => console.log(err));
  };

  const loadWallet = () => {
    axios
      .get(BASE_URL + "/customer/wallet/" + customerName)
      .then((res) => setWallet(res.data))
      .catch((err) => console.log(err));
  };

  const addMoney = (e) => {
    e.preventDefault();

    axios
      .put(BASE_URL + "/customer/wallet/" + customerName + "/" + amount)
      .then(() => {
        setAmount("");
        loadWallet();
      })
      .catch((err) => console.log(err));
  };

  const createWallet = (e) => {
    e.preventDefault();

    axios
      .post(BASE_URL + "/customer/wallet/" + customerName + "/" + (amount || 0))
      .then(() => {
        setAmount("");
        setWalletExists(true);
        loadWallet();
      })
      .catch((err) => {
        console.log(err);
        setError("Could not create wallet");
      });
  };

  if (walletExists === null) {
    return (
      <div className="container mt-4">
        <h4>Loading Wallet...</h4>
      </div>
    );
  }

  if (walletExists === false) {
    return (
      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-body">
            <h3>No Wallet Found</h3>
            <hr />
            <form onSubmit={createWallet}>
              <input
                type="text"
                className="form-control mb-3"
                value={customerName}
                disabled
              />
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Starting Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {error && <div className="alert alert-danger">{error}</div>}
              <button className="btn btn-primary w-100">
                Create Wallet
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-body">
          <h3>My Wallet</h3>
          <hr />
          <h4>
            Balance : {" "}
            ₹{wallet ? wallet.money : 0}
          </h4>

          <form className="mt-4" onSubmit={addMoney}>
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <button className="btn btn-success w-100">
              Add Money
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Wallet;