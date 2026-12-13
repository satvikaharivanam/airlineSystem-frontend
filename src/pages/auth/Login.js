import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { BASE_URL } from "../../config";

function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState("CUSTOMER");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleLogin = (e) => {
        e.preventDefault();
        setError("");
        let url = "";
        if (role === "CUSTOMER") {
            url =
                BASE_URL +
                "/customer/login/" +
                username +
                "/" +
                password;
        } else {
            url =
                BASE_URL +
                "/admin/login/" +
                username +
                "/" +
                password;
        }
        axios
            .get(url)
            .then((res) => {
                if (typeof res.data === "string" && res.data.includes("Logged")) {
                    localStorage.setItem("role", role);
                    if (role === "CUSTOMER") {
                        localStorage.setItem("customerName", username);
                        navigate("/customer");
                    } else {
                        localStorage.setItem("adminName", username);
                        navigate("/admin");
                    }
                } else {
                    setError(res.data);
                }

            })
            .catch((err) => {
                console.log(err);
                setError("Login Failed");
            });

    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow auth-card">
                        <div className="card-body">
                            <h3 className="text-center mb-4">
                                Airline Login
                            </h3>
                            <form onSubmit={handleLogin}>
                                <div className="mb-3">
                                    <select
                                        className="form-select"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="CUSTOMER">
                                            Customer
                                        </option>
                                        <option value="ADMIN">
                                            Admin
                                        </option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <input
                                        className="form-control"
                                        type="text"
                                        placeholder={
                                            role === "ADMIN"
                                                ? "Admin Username"
                                                : "Customer Username"
                                        }
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <input
                                        className="form-control"
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Login
                                </button>
                            </form>
                            <hr />
                            <p className="text-center mb-0">
                                Don't have an account?
                            </p>
                            <div className="d-grid mt-2">
                                <Link
                                    className="btn btn-outline-success"
                                    to="/register"
                                >
                                    Register Here
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default Login;