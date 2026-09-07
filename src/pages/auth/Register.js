import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { BASE_URL } from "../../config";

function Register() {

    const navigate = useNavigate();

    const [role, setRole] = useState("CUSTOMER");

    const [customerName, setCustomerName] = useState("");
    const [customerMobile, setCustomerMobile] = useState("");
    const [passport, setPassport] = useState("");
    const [customerPass, setCustomerPass] = useState("");

    const [adminName, setAdminName] = useState("");
    const [adminPass, setAdminPass] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleRegister = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (role === "CUSTOMER") {
            axios.post(
                BASE_URL + "/customer/register",
                {
                    customerName,
                    customerMobile,
                    passport,
                    customerPass
                }
            )
                .then(() => {
                    setSuccess("Customer Registered Successfully");
                    setTimeout(() => {
                        navigate("/login");
                    }, 1000);
                })
                .catch((err) => {
                    console.log(err);
                    setError("Customer Registration Failed");
                });
        } else {
            axios.post(
                BASE_URL + "/admin/register",
                {
                    adminName,
                    adminPass
                }
            )
                .then(() => {
                    setSuccess("Admin Registered Successfully");
                    setTimeout(() => {
                        navigate("/login");
                    }, 1000);
                })
                .catch((err) => {
                    console.log(err);
                    setError("Admin Registration Failed");
                });
        }
    };
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow">
                        <div className="card-body">
                            <h3 className="text-center mb-4">
                                Airline Registration
                            </h3>
                            <select
                                className="form-select mb-4"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="CUSTOMER">Customer</option>
                                <option value="ADMIN">Admin</option>
                            </select>
                            <form onSubmit={handleRegister}>
                                {role === "CUSTOMER" && (
                                    <>
                                        <input
                                            className="form-control mb-3"
                                            type="text"
                                            placeholder="Customer Name"
                                            value={customerName}
                                            onChange={(e) =>
                                                setCustomerName(e.target.value)
                                            }
                                            required
                                        />
                                        <input
                                            className="form-control mb-3"
                                            type="text"
                                            placeholder="Mobile Number"
                                            value={customerMobile}
                                            onChange={(e) =>
                                                setCustomerMobile(e.target.value)
                                            }
                                            required
                                        />
                                        <input
                                            className="form-control mb-3"
                                            type="text"
                                            placeholder="Passport Number"
                                            value={passport}
                                            onChange={(e) =>
                                                setPassport(e.target.value)
                                            }
                                            required
                                        />
                                        <input
                                            className="form-control mb-3"
                                            type="password"
                                            placeholder="Password"
                                            value={customerPass}
                                            onChange={(e) =>
                                                setCustomerPass(e.target.value)
                                            }
                                            required
                                        />
                                    </>
                                )}
                                {role === "ADMIN" && (
                                    <>
                                        <input
                                            className="form-control mb-3"
                                            type="text"
                                            placeholder="Admin Name"
                                            value={adminName}
                                            onChange={(e) =>
                                                setAdminName(e.target.value)
                                            }
                                            required
                                        />
                                        <input
                                            className="form-control mb-3"
                                            type="password"
                                            placeholder="Password"
                                            value={adminPass}
                                            onChange={(e) =>
                                                setAdminPass(e.target.value)
                                            }
                                            required
                                        />
                                    </>
                                )}
                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}
                                {success && (
                                    <div className="alert alert-success">
                                        {success}
                                    </div>
                                )}
                                <button
                                    className="btn btn-success w-100"
                                    type="submit"
                                >
                                    Register
                                </button>
                            </form>
                            <hr />
                            <p className="text-center">
                                Already have an account?
                                <br />
                                <Link to="/login">
                                    Login Here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;