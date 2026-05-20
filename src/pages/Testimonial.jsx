import React, { useEffect, useState } from "react";

import {
    createTestimonial,
    getTestimonials,
    deleteTestimonial
} from "../api/testimonial";

import Loading from "../components/Loading";

import {
    FaTrash,
    FaStar,
    FaTimes
} from "react-icons/fa";

function Testimonial() {

    const [testimonial, setTestimonial] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Modal State
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "",
        rate: "",
        message: "",
        image: null,
    });

    // =========================
    // GET ALL TESTIMONIALS
    // =========================

    const getAllTestimonials = async () => {

        try {

            setLoading(true);

            const response = await getTestimonials();

            console.log("GET API RESPONSE =>", response.data);

            // Safe Data
            const testimonialData = Array.isArray(response.data.data)
                ? response.data.data
                : [];

            setTestimonial(testimonialData);

        } catch (error) {

            console.log(error);

            setError("Failed to fetch testimonials");

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // DELETE TESTIMONIAL
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure want to delete?"
        );

        if (!confirmDelete) return;

        try {

            await deleteTestimonial(id);

            const updatedData = testimonial.filter(
                (item) => item?._id !== id
            );

            setTestimonial(updatedData);

        } catch (error) {

            console.log(error);

            alert("Delete failed");
        }
    };

    // =========================
    // HANDLE INPUT
    // =========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // =========================
    // HANDLE IMAGE
    // =========================

    const handleImage = (e) => {

        setFormData({
            ...formData,
            image: e.target.files[0],
        });
    };

    // =========================
    // CREATE TESTIMONIAL
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("role", formData.role);
            data.append("rate", formData.rate);
            data.append("message", formData.message);
            data.append("image", formData.image);

            const response = await createTestimonial(data);

            console.log("CREATE API RESPONSE =>", response.data);

            // Find newly created object safely
            const newTestimonial =
                response.data.data ||
                response.data.testimonial ||
                response.data;

            // Add New Item
            setTestimonial((prev) => [
                newTestimonial,
                ...prev,
            ]);

            // Close Modal
            setShowModal(false);

            // Reset Form
            setFormData({
                name: "",
                email: "",
                role: "",
                rate: "",
                message: "",
                image: null,
            });

            alert("Testimonial Created Successfully");

        } catch (error) {

            console.log(error);

            console.log(error.response?.data);

            alert(
                error.response?.data?.message ||
                "Failed to create testimonial"
            );
        }
    };

    // =========================
    // SEARCH FILTER
    // =========================

    const filteredTestimonials = testimonial.filter((item) => {

        // Prevent Undefined Error
        if (!item) return false;

        const name = String(item.name || "").toLowerCase();

        const email = String(item.email || "").toLowerCase();

        const role = String(item.role || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            name.includes(searchText) ||
            email.includes(searchText) ||
            role.includes(searchText)
        );
    });

    // =========================
    // USE EFFECT
    // =========================

    useEffect(() => {
        getAllTestimonials();
    }, []);

    // =========================
    // LOADING
    // =========================

    if (loading) {
        return <Loading />;
    }

    return (
        <div
            className="container-fluid min-vh-100 py-4"
            style={{
                background:
                    "linear-gradient(to right, #0f172a, #111827, #0f172a)",
            }}
        >

            {/* HEADER */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="text-white fw-bold">
                        Testimonial Page
                    </h2>

                    <p className="text-secondary mb-0">
                        Admin / Testimonials / List
                    </p>

                </div>

                <button
                    className="btn btn-primary px-4 py-2 fw-bold"
                    onClick={() => setShowModal(true)}
                >
                    + Add Testimonial
                </button>

            </div>

            {/* SEARCH */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search testimonials..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            {/* ERROR */}

            {
                error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )
            }

            {/* TABLE */}

            <div
                className="table-responsive rounded"
                style={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                }}
            >

                <table className="table table-dark table-hover align-middle mb-0">

                    <thead
                        style={{
                            backgroundColor: "#0f172a",
                        }}
                    >

                        <tr className="text-center">

                            <th>ID</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Rate</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredTestimonials.length > 0 ? (

                                filteredTestimonials.map((item) => (

                                    <tr key={item._id}>

                                        <td className="text-center">
                                            {"#" + item._id?.substring(0, 3)}
                                        </td>

                                        {/* IMAGE */}

                                        <td className="text-center">

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width="50"
                                                height="50"
                                                className="rounded-circle object-fit-cover"
                                            />

                                        </td>

                                        <td>{item.name}</td>

                                        <td>{item.email}</td>

                                        <td>{item.role}</td>

                                        {/* RATING */}

                                        <td>

                                            {
                                                [...Array(5)].map((_, i) => (

                                                    <FaStar
                                                        key={i}
                                                        className={
                                                            i < Math.floor(item.rate)
                                                                ? "text-warning"
                                                                : "text-secondary"
                                                        }
                                                    />

                                                ))
                                            }

                                        </td>

                                        {/* MESSAGE */}

                                        <td style={{ maxWidth: "250px" }}>
                                            {item.message?.substring(0, 25)}...
                                        </td>

                                        {/* DATE */}

                                        <td>

                                            {
                                                new Date(item.createdAt)
                                                    .toLocaleDateString()
                                            }

                                        </td>

                                        {/* DELETE */}

                                        <td>

                                            <div className="d-flex justify-content-center">

                                                <FaTrash
                                                    className="text-danger"
                                                    style={{
                                                        cursor: "pointer"
                                                    }}
                                                    onClick={() =>
                                                        handleDelete(item._id)
                                                    }
                                                />

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="text-center py-4 text-white"
                                    >
                                        No Testimonials Found
                                    </td>

                                </tr>
                            )
                        }

                    </tbody>

                </table>

            </div>

            {/* =========================
                MODAL
            ========================= */}

            {
                showModal && (

                    <div
                        className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
                        style={{
                            backgroundColor: "rgba(0,0,0,0.7)",
                            zIndex: 9999,
                        }}
                    >

                        <div
                            className="p-4 rounded"
                            style={{
                                width: "700px",
                                background: "#1e293b",
                                border: "1px solid #334155",
                            }}
                        >

                            {/* HEADER */}

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <h3 className="text-white fw-bold">
                                    Add New Testimonial
                                </h3>

                                <FaTimes
                                    className="text-white fs-4"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => setShowModal(false)}
                                />

                            </div>

                            {/* FORM */}

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    {/* NAME */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter name"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    {/* EMAIL */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter email"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    {/* ROLE */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Role
                                        </label>

                                        <input
                                            type="text"
                                            name="role"
                                            value={formData.role}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter role"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    {/* RATE */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Rating
                                        </label>

                                        <input
                                            type="number"
                                            name="rate"
                                            value={formData.rate}
                                            min="1"
                                            max="5"
                                            step="0.1"
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter rating"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    {/* MESSAGE */}

                                    <div className="col-md-12 mb-3">

                                        <label className="text-white mb-2">
                                            Message
                                        </label>

                                        <textarea
                                            rows="4"
                                            name="message"
                                            value={formData.message}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter message"
                                            onChange={handleChange}
                                            required
                                        ></textarea>

                                    </div>

                                    {/* IMAGE */}

                                    <div className="col-md-12 mb-4">

                                        <label className="text-white mb-2">
                                            Upload Image
                                        </label>

                                        <input
                                            type="file"
                                            className="form-control bg-dark text-white border-secondary"
                                            onChange={handleImage}
                                            required
                                        />

                                    </div>

                                </div>

                                {/* BUTTONS */}

                                <div className="d-flex justify-content-end gap-3">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Save Testimonial
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>
                )
            }

        </div>
    );
}

export default Testimonial;