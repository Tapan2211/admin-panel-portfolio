import React, { useEffect, useState } from "react";

import {
    createProject,
    getProjects,
    deleteProject,
    updateProject
} from "../api/project";

import Loading from "../components/Loading";

import {
    FaTrash,
    FaTimes,
    FaEdit,
    FaExternalLinkAlt,
    FaGithub
} from "react-icons/fa";

function Project() {

    const [project, setProject] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Modal State
    const [showModal, setShowModal] = useState(false);

    // Edit State
    const [editId, setEditId] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        techStack: "",
        githubLink: "",
        liveLink: "",
        category: "",
        image: null,
    });

    // =========================
    // GET ALL PROJECTS
    // =========================

    const getAllProjects = async () => {

        try {

            setLoading(true);

            const response = await getProjects();

            const projectData = Array.isArray(response.data.data)
                ? response.data.data
                : response.data.projects || [];

            setProject(projectData);

        } catch (error) {

            console.log(error);

            setError("Failed to fetch projects");

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // DELETE PROJECT
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure want to delete?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProject(id);

            const updatedData = project.filter(
                (item) => item?._id !== id
            );

            setProject(updatedData);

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
    // CREATE / UPDATE PROJECT
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("techStack", formData.techStack);
            data.append("githubLink", formData.githubLink);
            data.append("liveLink", formData.liveLink);
            data.append("category", formData.category);

            if (formData.image) {
                data.append("image", formData.image);
            }

            // UPDATE

            if (editId) {

                const response = await updateProject(editId, data);

                const updatedProject =
                    response.data.data ||
                    response.data.project;

                const updatedList = project.map((item) =>
                    item._id === editId
                        ? updatedProject
                        : item
                );

                setProject(updatedList);

                alert("Project Updated Successfully");

            } else {

                // CREATE

                const response = await createProject(data);

                const newProject =
                    response.data.data ||
                    response.data.project ||
                    response.data;

                setProject((prev) => [
                    newProject,
                    ...prev,
                ]);

                alert("Project Created Successfully");
            }

            // CLOSE MODAL

            setShowModal(false);

            // RESET FORM

            setFormData({
                title: "",
                description: "",
                techStack: "",
                githubLink: "",
                liveLink: "",
                category: "",
                image: null,
            });

            setEditId(null);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed"
            );
        }
    };

    // =========================
    // EDIT PROJECT
    // =========================

    const handleEdit = (item) => {

        setEditId(item._id);

        setFormData({
            title: item.title || "",
            description: item.description || "",
            techStack: item.techStack || "",
            githubLink: item.githubLink || "",
            liveLink: item.liveLink || "",
            category: item.category || "",
            image: null,
        });

        setShowModal(true);
    };

    // =========================
    // SEARCH FILTER
    // =========================

    const filteredProjects = project.filter((item) => {

        if (!item) return false;

        const title = String(item.title || "").toLowerCase();

        const category = String(item.category || "").toLowerCase();

        const techStack = String(item.techStack || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            title.includes(searchText) ||
            category.includes(searchText) ||
            techStack.includes(searchText)
        );
    });

    // =========================
    // RESET FORM DATA
    // =========================
    const resetForm = () => {

        setFormData({
            title: "",
            description: "",
            techStack: "",
            githubLink: "",
            liveLink: "",
            category: "",
            image: null,
        });

        setEditId(null);
    };

    // =========================
    // USE EFFECT
    // =========================

    useEffect(() => {
        getAllProjects();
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
                        Project Page
                    </h2>

                    <p className="text-secondary mb-0">
                        Admin / Projects / List
                    </p>

                </div>

                <button
                    className="btn btn-primary px-4 py-2 fw-bold"
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                        // setEditId(null);
                    }}
                >
                    + Add Project
                </button>

            </div>

            {/* SEARCH */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search projects..."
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
                            <th>Title</th>
                            <th>Category</th>
                            <th>Tech Stack</th>
                            <th>Links</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredProjects.length > 0 ? (

                                filteredProjects.map((item) => (

                                    <tr key={item._id}>

                                        <td className="text-center">
                                            {"#" + item._id?.substring(0, 3)}
                                        </td>

                                        {/* IMAGE */}

                                        <td className="text-center">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                width="60"
                                                height="60"
                                                className="rounded object-fit-cover"
                                            />

                                        </td>

                                        {/* TITLE */}

                                        <td>{item.title}</td>

                                        {/* CATEGORY */}

                                        <td>{item.category}</td>

                                        {/* TECH STACK */}

                                        <td style={{ maxWidth: "200px" }}>
                                            {
                                                Array.isArray(item.techStack)
                                                    ? item.techStack.join(", ").substring(0, 25) + "..."
                                                    : item.techStack?.substring(0, 25) + "..."
                                            }
                                        </td>

                                        {/* LINKS */}

                                        <td>

                                            <div className="d-flex gap-3 justify-content-center">

                                                <a
                                                    href={item.githubLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-white"
                                                >
                                                    <FaGithub />
                                                </a>

                                                <a
                                                    href={item.liveLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-info"
                                                >
                                                    <FaExternalLinkAlt />
                                                </a>

                                            </div>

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

                                            <div className="d-flex justify-content-center gap-3">

                                                <FaEdit
                                                    className="text-info"
                                                    style={{ cursor: "pointer" }}
                                                    onClick={() =>
                                                        handleEdit(item)
                                                    }
                                                />

                                                <FaTrash
                                                    className="text-danger"
                                                    style={{ cursor: "pointer" }}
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
                                        colSpan="8"
                                        className="text-center py-4 text-white"
                                    >
                                        No Projects Found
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
                                width: "750px",
                                background: "#1e293b",
                                border: "1px solid #334155",
                            }}
                        >

                            {/* HEADER */}

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <h3 className="text-white fw-bold">
                                    {
                                        editId
                                            ? "Update Project"
                                            : "Add New Project"
                                    }
                                </h3>

                                <FaTimes
                                    className="text-white fs-4"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => {
                                        setShowModal(false);
                                        resetForm();
                                    }}
                                />

                            </div>

                            {/* FORM */}

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Title
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter title"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Category
                                        </label>

                                        <input
                                            type="text"
                                            name="category"
                                            value={formData.category}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter category"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-12 mb-3">

                                        <label className="text-white mb-2">
                                            Tech Stack
                                        </label>

                                        <input
                                            type="text"
                                            name="techStack"
                                            value={formData.techStack}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="React, Node, MongoDB"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Github Link
                                        </label>

                                        <input
                                            type="text"
                                            name="githubLink"
                                            value={formData.githubLink}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Github URL"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            Live Link
                                        </label>

                                        <input
                                            type="text"
                                            name="liveLink"
                                            value={formData.liveLink}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Live URL"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-12 mb-3">

                                        <label className="text-white mb-2">
                                            Description
                                        </label>

                                        <textarea
                                            rows="4"
                                            name="description"
                                            value={formData.description}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter description"
                                            onChange={handleChange}
                                            required
                                        ></textarea>

                                    </div>

                                    <div className="col-md-12 mb-4">

                                        <label className="text-white mb-2">
                                            Upload Image
                                        </label>

                                        <input
                                            type="file"
                                            className="form-control bg-dark text-white border-secondary"
                                            onChange={handleImage}
                                            required={!editId}
                                        />

                                    </div>

                                </div>

                                {/* BUTTONS */}

                                <div className="d-flex justify-content-end gap-3">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => { setShowModal(false); resetForm(); }}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        {
                                            editId
                                                ? "Update Project"
                                                : "Save Project"
                                        }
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

export default Project;