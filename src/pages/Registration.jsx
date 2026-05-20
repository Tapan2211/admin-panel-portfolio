import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from '../api/authApi';


export default function Registration() {
    const navigate = useNavigate();
    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormdata({ ...formdata, [e.target.name]: e.target.value })
    }

    const handleClick = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {

            const res = await registerUser(formdata);

            //save auth
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.admin));
            localStorage.setItem("isAuth", "true");

            //Home
            navigate('/');

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong")
        } finally {
            setLoading(false);
        }

    }

    const handleRegister = () => {
        navigate("/login")
    }

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4" style={{ width: "350px" }}>
                <h3 className="text-center mb-4">Registration</h3>

                <div className="mb-3">

                    <label className="form-label"> Username</label>
                    <input type="text"
                        className="form-control"
                        name="name"
                        placeholder="Enter username"
                        onChange={handleChange} />
                </div>

                <div className="mb-3">

                    <label className="form-label"> Email </label>
                    <input type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter username"
                        onChange={handleChange} />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter password"
                        onChange={handleChange} />
                </div>

                {error && <p style={{ color: "red" }}> {error}</p>}

                <button className="btn btn-primary w-100" disabled={loading} onClick={handleClick}>
                    {loading ? "Registering..." : "Register"}
                </button>

                <div className="mt-3 d-flex justify-content-center" onClick={handleRegister}>
                    <p className="text-primary fw-bold text-decoration-underline" style={{ cursor: "pointer" }}>Already Register?</p>
                </div>
            </div>
        </div>
    )
}