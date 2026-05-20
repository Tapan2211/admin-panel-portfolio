import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CIcon from "@coreui/icons-react";
import { logout } from "../utils/auth";
import {
    cilAccountLogout,
    cilPeople
} from "@coreui/icons";
function Navbar() {
    const navigate = useNavigate();
    const localStorageData = localStorage.getItem('user');
    const user = localStorageData ? JSON.parse(localStorageData) : null;

    const userName = user?.name;
    console.log("userName :-", userName);

    const handleLogout = () => {
        logout();
        window.location.reload()
        navigate("/login", { replace: true });

    }

    return (
        <nav className="navbar navbar-dark bg-primary custom-navbar">

            <div className="container-fluid">

                <Link
                    to="/"
                    className="navbar-brand text-decoration-none"
                >
                    Admin Panel
                </Link>


                <ul className="navbar-nav flex-row gap-4">

                    {/* <li className="nav-item">
                        <Link
                            to="/"
                            className="nav-link"
                            style={{ cursor: "pointer" }}
                        >
                            Home
                        </Link>
                    </li> */}

                    <li className="nav-item d-flex align-items-center">

                        <CIcon
                            className="nav-icon text-white me-2"
                            icon={cilPeople}
                            width={20}
                            height={20}
                            title="User"
                        />

                        <p className="text-white mb-0">
                            {userName}
                        </p>

                    </li>


                    <li className="nav-item d-flex align-items-center" style={{ cursor: "pointer" }}>
                        <CIcon
                            className="nav-icon text-white ms-2 me-2 p-2"
                            icon={cilAccountLogout}
                            size="xxl"
                            title="Logout"
                            onClick={handleLogout}
                        />
                    </li>

                </ul>

            </div>

        </nav>
    );
}

export default Navbar;