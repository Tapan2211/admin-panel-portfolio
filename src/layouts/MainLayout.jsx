import React from 'react';
import { Outlet } from "react-router-dom";

import Navbar from '../components/Navbar';
import SidebarComp from '../components/SidebarComp';

const MainLayout = () => {
    return (
        <div style={{
            background:
                "linear-gradient(to right, #0f172a, #111827, #0f172a)",
            color: "white"
        }}>
            {/* Navbar */}
            <Navbar />

            {/* Dashboard Section */}
            <div className="dashboard-layout">

                {/* Sidebar */}
                <SidebarComp />

                {/* Dynamic Page Content */}
                <div className="main-content">

                    <Outlet />

                </div>

            </div>
        </div>
    )
}

export default MainLayout
