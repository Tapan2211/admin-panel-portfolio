import React, { useEffect, useState } from 'react';
import Loading from "../components/Loading";
import {
    createResume,
    getResumes,
    deleteResume
} from '../api/resume';

import {
    FaTrash,
    FaTimes,
    FaFilePdf
} from "react-icons/fa";

const Resume = () => {

    const [resume, setResume] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Modal
    const [showModal, setShowModal] = useState(false);

    // Form Data
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        resumeUrl: null,
    });

    // =========================
    // GET ALL RESUMES
    // =========================

    const getAllResumes = async () => {

        try {

            setLoading(true);

            const response = await getResumes();

            console.log("GET RESPONSE =>", response.data);

            const resumeData = Array.isArray(response.data.data)
                ? response.data.data
                : [];

            setResume(resumeData);

        } catch (error) {

            console.log(error);

            setError("Failed to fetch resumes");

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // DELETE RESUME
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure want to delete?"
        );

        if (!confirmDelete) return;

        try {

            await deleteResume(id);

            const updatedData = resume.filter(
                (item) => item._id !== id
            );

            setResume(updatedData);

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
    // HANDLE PDF
    // =========================

    const handleFile = (e) => {

        setFormData({
            ...formData,
            resumeUrl: e.target.files[0],
        });
    };

    // =========================
    // CREATE RESUME
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("resumeUrl", formData.resumeUrl);

            const response = await createResume(data);

            console.log("CREATE RESPONSE 123 =>", response.data);

            // Safe Response
            const newResume =
                response.data.data ||
                response.data.resume ||
                response.data;

            // Add Instantly
            setResume((prev) => [
                newResume,
                ...prev,
            ]);

            // Close Modal
            setShowModal(false);

            // Reset Form
            setFormData({
                name: "",
                email: "",
                resumeUrl: null,
            });

            alert("Resume Uploaded Successfully");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to upload resume"
            );
        }
    };

    // =========================
    // SEARCH FILTER
    // =========================

    const filteredResume = resume.filter((item) => {

        if (!item) return false;

        const name = String(item.name || "").toLowerCase();

        const email = String(item.email || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            name.includes(searchText) ||
            email.includes(searchText)
        );
    });

    // =========================
    // USE EFFECT
    // =========================

    useEffect(() => {
        getAllResumes();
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
                        Resume Page
                    </h2>

                    <p className="text-secondary mb-0">
                        Admin / Resume / List
                    </p>

                </div>

                <button
                    className="btn btn-primary px-4 py-2 fw-bold"
                    onClick={() => setShowModal(true)}
                >
                    + Add Resume
                </button>

            </div>

            {/* SEARCH */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search resumes..."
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

                            <th className="py-3">PDF</th>

                            <th className="py-3">Name</th>

                            <th className="py-3">Email</th>

                            <th className="py-3">Date</th>

                            <th className="py-3">Action</th>

                        </tr>

                    </thead>

                    {/* TABLE BODY */}

                    <tbody>

                        {
                            filteredResume.length > 0 ? (

                                filteredResume.map((item) => (

                                    <tr
                                        key={item._id}
                                        className="text-center align-middle"
                                    >

                                        {/* ID */}

                                        <td>
                                            {"#" + item._id?.substring(0, 4)}
                                        </td>

                                        {/* PDF */}

                                        <td>

                                            <a
                                                href={item.resumeUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn btn-danger btn-sm"
                                            >

                                                <FaFilePdf className="me-2" />

                                                View PDF

                                            </a>

                                        </td>

                                        {/* NAME */}

                                        <td className="fw-semibold">
                                            {item.name}
                                        </td>

                                        {/* EMAIL */}

                                        <td>
                                            {item.email}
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
                                        colSpan="6"
                                        className="text-center py-4 text-white"
                                    >
                                        No Resume Found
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
                                width: "600px",
                                background: "#1e293b",
                                border: "1px solid #334155",
                            }}
                        >

                            {/* HEADER */}

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <h3 className="text-white fw-bold">
                                    Add Resume
                                </h3>

                                <FaTimes
                                    className="text-white fs-4"
                                    style={{
                                        cursor: "pointer"
                                    }}
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                />

                            </div>

                            {/* FORM */}

                            <form onSubmit={handleSubmit}>

                                {/* NAME */}

                                <div className="mb-3">

                                    <label className="text-white mb-2">
                                        Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Enter name"
                                        required
                                    />

                                </div>

                                {/* EMAIL */}

                                <div className="mb-3">

                                    <label className="text-white mb-2">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-control bg-dark text-white border-secondary"
                                        placeholder="Enter email"
                                        required
                                    />

                                </div>

                                {/* PDF */}

                                <div className="mb-4">

                                    <label className="text-white mb-2">
                                        Upload Resume PDF
                                    </label>

                                    <input
                                        type="file"
                                        accept=".pdf"
                                        className="form-control bg-dark text-white border-secondary"
                                        onChange={handleFile}
                                        required
                                    />

                                </div>

                                {/* BUTTONS */}

                                <div className="d-flex justify-content-end gap-3">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Save Resume
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>
                )
            }

        </div>
    );
};

export default Resume;