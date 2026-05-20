import React, { useState, useEffect } from 'react'
import Loading from "../components/Loading";
import { createSkill, getSkills, deleteSkill } from '../api/skill';

import {
    FaTrash,
    FaStar,
    FaTimes
} from "react-icons/fa";

const Skill = () => {

    const [skill, setSkill] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Modal State
    const [showModal, setShowModal] = useState(false);

    // Form Data
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        level: "",
        image: null,
    });

    // =========================
    // GET ALL TESTIMONIALS
    // =========================

    const getAllSkills = async () => {

        try {

            setLoading(true);

            const response = await getSkills();

            console.log("GET API RESPONSE =>", response.data);

            // Safe Data
            const skillData = Array.isArray(response.data.data)
                ? response.data.data
                : [];

            setSkill(skillData);

        } catch (error) {

            console.log(error);

            setError("Failed to fetch skills");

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

            await deleteSkill(id);

            const updatedData = skill.filter(
                (item) => item?._id !== id
            );

            setSkill(updatedData);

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
    // CREATE SKILL
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("category", formData.category);
            data.append("level", formData.level);
            data.append("image", formData.image);

            const response = await createSkill(data);

            console.log(response.data);

            const newSkill =
                response.data.data ||
                response.data.skill ||
                response.data;

            setSkill((prev) => [
                newSkill,
                ...prev,
            ]);

            setShowModal(false);

            setFormData({
                name: "",
                category: "",
                level: "",
                image: null,
            });

            alert("Skill Created Successfully");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to create skill"
            );
        }
    };

    // =========================
    // SEARCH FILTER
    // =========================

    const filteredSkill = skill.filter((item) => {

        // Prevent Undefined Error
        if (!item) return false;

        const name = String(item.name || "").toLowerCase();

        const level = String(item.level || "").toLowerCase();

        const category = String(item.category || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            name.includes(searchText) ||
            level.includes(searchText) ||
            category.includes(searchText)
        );
    });

    // =========================
    // USE EFFECT
    // =========================

    useEffect(() => {
        getAllSkills();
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
                        Skill Page
                    </h2>

                    <p className="text-secondary mb-0">
                        Admin / Skill / List
                    </p>

                </div>

                <button
                    className="btn btn-primary px-4 py-2 fw-bold"
                    onClick={() => setShowModal(true)}
                >
                    + Add Skill
                </button>

            </div>

            {/* SEARCH */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search skills..."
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

                    {/* TABLE HEADER */}

                    <thead
                        style={{
                            backgroundColor: "#0f172a",
                        }}
                    >

                        <tr className="text-center align-middle">

                            <th className="py-3">ID</th>

                            <th className="py-3">Image</th>

                            <th className="py-3">Name</th>

                            <th className="py-3">Level</th>

                            <th className="py-3">Category</th>

                            <th className="py-3">Date</th>

                            <th className="py-3">Action</th>

                        </tr>

                    </thead>

                    {/* TABLE BODY */}

                    <tbody>

                        {
                            filteredSkill.length > 0 ? (

                                filteredSkill.map((item) => (

                                    <tr
                                        key={item._id}
                                        className="text-center align-middle"
                                    >

                                        {/* ID */}

                                        <td>
                                            {"#" + item._id?.substring(0, 3)}
                                        </td>

                                        {/* IMAGE */}

                                        <td>

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width="55"
                                                height="55"
                                                className="rounded-circle object-fit-cover border border-secondary"
                                                style={{
                                                    objectFit: "cover",
                                                }}
                                            />

                                        </td>

                                        {/* NAME */}

                                        <td className="fw-semibold">
                                            {item.name}
                                        </td>

                                        {/* LEVEL */}

                                        <td>
                                            {item.level}
                                        </td>

                                        {/* CATEGORY */}

                                        <td>
                                            {item.category}
                                        </td>

                                        {/* DATE */}

                                        <td>
                                            {
                                                new Date(item.createdAt)
                                                    .toLocaleString()
                                            }
                                        </td>

                                        {/* ACTION */}

                                        <td>

                                            <FaTrash
                                                className="text-danger"
                                                style={{
                                                    cursor: "pointer",
                                                    fontSize: "18px",
                                                }}
                                                onClick={() =>
                                                    handleDelete(item._id)
                                                }
                                            />

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center py-4 text-white"
                                    >
                                        No Skills Found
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
                                    Add New Skill
                                </h3>

                                <FaTimes
                                    className="text-white fs-4"
                                    style={{
                                        cursor: "pointer"
                                    }}
                                    onClick={() => setShowModal(false)}
                                />

                            </div>

                            {/* FORM */}

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    {/* NAME */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Skill Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter skill name"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    {/* CATEGORY */}

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Category
                                        </label>

                                        <select
                                            name="category"
                                            value={formData.category}
                                            className="form-select bg-dark text-white border-secondary"
                                            onChange={handleChange}
                                            required
                                        >

                                            <option value="">
                                                Select Category
                                            </option>

                                            <option value="Frontend">
                                                Frontend
                                            </option>

                                            <option value="Backend">
                                                Backend
                                            </option>

                                            <option value="Database">
                                                Database
                                            </option>

                                            <option value="DevOps">
                                                DevOps
                                            </option>

                                        </select>

                                    </div>

                                    {/* LEVEL */}

                                    <div className="col-md-12 mb-3">

                                        <label className="text-white mb-2">
                                            Skill Level
                                        </label>

                                        <div className="d-flex gap-3">

                                            {
                                                ["Beginner", "Intermediate", "Advanced", "Expert"]
                                                    .map((level) => (

                                                        <button
                                                            type="button"
                                                            key={level}
                                                            className={
                                                                formData.level === level
                                                                    ? "btn btn-primary"
                                                                    : "btn btn-outline-light"
                                                            }
                                                            onClick={() =>
                                                                setFormData({
                                                                    ...formData,
                                                                    level,
                                                                })
                                                            }
                                                        >
                                                            {level}
                                                        </button>

                                                    ))
                                            }

                                        </div>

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
                                        Save Skill
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>
                )
            }
        </div>
    )
}

export default Skill
