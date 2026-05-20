import React, { useEffect, useState } from 'react';
import { MdDelete } from "react-icons/md";
import { getContacts, getSingleContact, deleteContact } from '../api/contactApi';
import Loading from '../components/Loading';
import { FaTrash, FaStar, FaRoad } from "react-icons/fa";

const Contact = () => {

    const [contact, setContact] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedContact, setSelectedContact] = useState(null);
    const [search, setSearch] = useState("");

    //Get All Contact Inquiries
    const getAllContact = async () => {
        try {
            setLoading(true);
            const response = await getContacts();
            console.log("Contact list =>", response);
            setContact(response.data.data);
        } catch (error) {
            setError("Failed to fetch contacts list")
        } finally {
            setLoading(false);
        }
    }

    //Delete Contact Inquiries
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure want to delete?"
        );

        if (!confirmDelete) return;

        try {
            await deleteContact(id);

            //remove delete item from state
            const updatedData = contact.filter(
                (item) => item._id !== id
            )
            setContact(updatedData);

        } catch (error) {
            console.log(error);
            alert("Delete failed");
        }
    }

    //Showing popup full details
    const handleShow = (item) => {
        setSelectedContact(item);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
    };

    //search by Name, email, mobile
    const filteredContact = contact.filter((item) => {

        const name = String(item.name || "").toLowerCase();

        const email = String(item.email || "").toLowerCase();

        const mobile = String(item.mobile || "").toLowerCase();

        const searchText = search.toLowerCase();

        return (
            name.includes(searchText) ||
            email.includes(searchText) ||
            mobile.includes(searchText)
        );
    });


    useEffect(() => {
        getAllContact()
    }, []);


    if (loading) {
        return <Loading />;
    }

    return (
        <div>
            <h3 class="fw-bold">Contact</h3>
            <h6>Admin / Contact / Inquiries</h6>

            {/* <div className="row mb-3">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by name, email, mobile"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div> */}

            {/* Search */}
            <div className="row mb-4">

                <div className="col-md-4">

                    <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        placeholder="Search contact..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            {
                error && <h3>{error}</h3>
            }
            <div
                className="table-responsive rounded"
                style={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                }}
            >

                <table className='table table-dark table-hover align-middle mb-0'>
                    <thead
                        style={{
                            backgroundColor: "#0f172a",
                        }}>
                        <tr className='text-center'>
                            <th>No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredContact.length > 0 ? filteredContact.map((item, index) => (
                                <tr
                                    key={item._id}
                                    className="text-center"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleShow(item)}>

                                    <td className='text-center'>{"#" + item._id.substring(0, 4)}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.mobile}</td>
                                    <td>{item.message.substring(0, 30)}...</td>
                                    <td>{
                                        new Date(item.createdAt)
                                            .toLocaleString()
                                    }</td>
                                    <td>

                                        <div className="d-flex gap-3 justify-content-center">

                                            <FaTrash
                                                className="text-danger"
                                                style={{
                                                    cursor: "pointer"
                                                }}
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Prevent row click
                                                    handleDelete(item._id);
                                                }}
                                            />

                                        </div>

                                    </td>

                                </tr>
                            )) : (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="text-center py-4"
                                    >
                                        No Testimonials Found
                                    </td>

                                </tr>
                            )
                        }
                    </tbody>
                </table>

                {
                    showModal && (
                        <div
                            className="modal d-block"
                            tabIndex="-1"
                            style={{
                                backgroundColor: "rgba(0,0,0,0.6)"
                            }}
                        >

                            <div className="modal-dialog modal-dialog-centered">

                                <div className="modal-content border-0 shadow">

                                    <div
                                        className="modal-header"
                                        style={{
                                            background:
                                                "linear-gradient(to right, #0f172a, #111827, #0f172a)",
                                            color: "white"
                                        }}
                                    >

                                        <h5 className="modal-title">
                                            Contact Details
                                        </h5>

                                        <button
                                            type="button"
                                            className="btn-close btn-close-white"
                                            onClick={handleClose}
                                        ></button>

                                    </div>

                                    <div className="modal-body">

                                        <div className="mb-3">
                                            <strong>Name :</strong>
                                            <p className="mb-0">
                                                {selectedContact?.name}
                                            </p>
                                        </div>

                                        <div className="mb-3">
                                            <strong>Email :</strong>
                                            <p className="mb-0">
                                                {selectedContact?.email}
                                            </p>
                                        </div>

                                        <div className="mb-3">
                                            <strong>Mobile :</strong>
                                            <p className="mb-0">
                                                {selectedContact?.mobile}
                                            </p>
                                        </div>

                                        <div>
                                            <strong>Message :</strong>

                                            <p className="mb-0 mt-1">
                                                {selectedContact?.message}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Contact
