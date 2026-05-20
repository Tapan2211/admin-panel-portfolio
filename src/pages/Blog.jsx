import React, { useState, useEffect } from 'react'

import {
    createBlog,
    getBlogs,
    updateBlog,
    deleteBlog
} from '../api/blog';
import Loading from '../components/Loading';
import {
    FaTrash,
    FaTimes,
    FaEdit,
    FaExternalLinkAlt,
    FaGithub
} from "react-icons/fa";

const Blog = () => {

    const [blog, setBlog] = useState([]);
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
        slug: "",
        content: "",
        tags: "",
        image: null,
    });

    // =========================
    // GET ALL PROJECTS
    // =========================

    const getAllBlogs = async () => {

        try {

            setLoading(true);

            const response = await getBlogs();

            const blogData = Array.isArray(response.data.data)
                ? response.data.data
                : response.data.projects || [];

            console.log("BLOGS_LIST", blogData)
            setBlog(blogData);

        } catch (error) {

            console.log(error);

            setError("Failed to fetch projects");

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // SEARCH FILTER
    // =========================

    const filteredBlogs = blog.filter((item) => {

        if (!item) return false;

        const title = String(item.title || "").toLowerCase();

        const slug = String(item.slug || "").toLowerCase();

        const tags = String(item.tags || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            title.includes(searchText) ||
            slug.includes(searchText) ||
            tags.includes(searchText)
        );
    });

    // =========================
    // DELETE PROJECT
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure want to delete?"
        );

        if (!confirmDelete) return;

        try {

            await deleteBlog(id);

            const updatedData = blog.filter(
                (item) => item?._id !== id
            );

            setBlog(updatedData);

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
            data.append("slug", formData.slug);
            data.append("content", formData.content);
            data.append("tags", formData.tags);

            if (formData.image) {
                data.append("image", formData.image);
            }

            // UPDATE

            if (editId) {

                const response = await updateBlog(editId, data);

                const updatedBlog =
                    response.data.data ||
                    response.data.blog;

                const updatedList = blog.map((item) =>
                    item._id === editId
                        ? updatedBlog
                        : item
                );

                setBlog(updatedList);

                alert("Blog Updated Successfully");

            } else {

                // CREATE

                const response = await createBlog(data);

                const newBlog =
                    response.data.data ||
                    response.data.blog ||
                    response.data;

                setBlog((prev) => [
                    newBlog,
                    ...prev,
                ]);

                alert("Blog Created Successfully");
            }

            // CLOSE MODAL

            setShowModal(false);

            // RESET FORM

            setFormData({
                title: "",
                slug: "",
                content: "",
                tags: "",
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
            slug: item.slug || "",
            content: item.content || "",
            tags: item.tags || "",
            image: null,
        });

        setShowModal(true);
    };

    // =========================
    // RESET FORM DATA
    // =========================
    const resetForm = () => {

        setFormData({
            title: "",
            slug: "",
            content: "",
            tags: "",
            image: null,
        });

        setEditId(null);
    };

    // =========================
    // USE EFFECT
    // =========================

    useEffect(() => {
        getAllBlogs();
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
                        Blog Page
                    </h2>

                    <p className="text-secondary mb-0">
                        Admin / Blogs / List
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
                    + Add Blog
                </button>

            </div>

            {/* SEARCH */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search blogs..."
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
                            <th>Slug</th>
                            <th>content</th>
                            <th>tags</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>
                    <tbody>
                        {
                            filteredBlogs.length > 0 ? (

                                filteredBlogs.map((item) => (

                                    <tr key={item._id} >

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

                                        <td>{item.title?.substring(0, 25)}</td>

                                        {/* SLUG */}

                                        <td>{item.slug?.substring(0, 25)}</td>

                                        {/* CONTENT */}

                                        <td style={{ maxWidth: "200px" }}>
                                            {
                                                Array.isArray(item.content)
                                                    ? item.content.join(", ").substring(0, 25) + "..."
                                                    : item.content?.substring(0, 25) + "..."
                                            }
                                        </td>

                                        {/* TAGS */}

                                        <td>{item.tags}</td>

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
                                            Slug
                                        </label>

                                        <input
                                            type="text"
                                            name="slug"
                                            value={formData.slug}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Enter slug"
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-12 mb-3">

                                        <label className="text-white mb-2">
                                            Content
                                        </label>

                                        <input
                                            type="text"
                                            name="content"
                                            value={formData.content}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder=""
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="text-white mb-2">
                                            tags
                                        </label>

                                        <input
                                            type="text"
                                            name="tags"
                                            value={formData.tags}
                                            className="form-control bg-dark text-white border-secondary"
                                            placeholder="Tags"
                                            onChange={handleChange}
                                            required
                                        />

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
    )
}

export default Blog
