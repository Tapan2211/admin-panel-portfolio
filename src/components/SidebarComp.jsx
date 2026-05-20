import React from "react";

import {
    CBadge,
    CSidebar,
    CSidebarBrand,
    CSidebarHeader,
    CSidebarNav,
    CNavGroup,
    CNavTitle,
    CNavItem,

} from "@coreui/react";

import CIcon from "@coreui/icons-react";

import {
    cibBlogger,
    cilLayers,
    cilHome,
    cibWhenIWork,
    cibSkillshare,
    cibCoderwall,
    cibPagekit,
    cilAccountLogout,
    cilPeople
} from "@coreui/icons";

function SidebarComp() {

    return (
        <CSidebar
            className="sidebar"
            style={{
                background:
                    "linear-gradient(to right, #0f172a, #111827, #0f172a)",
                color: "white"
            }}
        >

            {/* <CSidebarHeader className="border-bottom">
                <CSidebarBrand>
                    CUI
                </CSidebarBrand>
            </CSidebarHeader> */}

            <CSidebarNav>

                {/* <CNavTitle>Dashboard</CNavTitle> */}

                <CNavItem href="/">
                    <CIcon customClassName="nav-icon" icon={cilHome} />
                    Home
                </CNavItem>

                <CNavItem href="/blog">
                    <CIcon customClassName="nav-icon" icon={cibBlogger} />
                    Blogs
                </CNavItem>

                <CNavItem href="/project">
                    <CIcon customClassName="nav-icon" icon={cibWhenIWork} />
                    Projects
                    <CBadge color="primary ms-auto">
                        NEW
                    </CBadge>
                </CNavItem>

                {/* <CNavGroup
                    toggler={
                        <>
                            <CIcon customClassName="nav-icon" icon={cilPuzzle} />
                            Products
                        </>
                    }
                >
                    <CNavItem href="#">
                        Product List
                    </CNavItem>

                    <CNavItem href="#">
                        Add Product
                    </CNavItem>

                </CNavGroup> */}

                <CNavItem href="/resume">
                    <CIcon customClassName="nav-icon" icon={cibPagekit} />
                    Resume
                </CNavItem>

                <CNavItem href="/skills">
                    <CIcon customClassName="nav-icon" icon={cibSkillshare} />
                    Skills
                </CNavItem>

                <CNavItem href="/testimonials">
                    <CIcon customClassName="nav-icon" icon={cibCoderwall} />
                    Testimonials
                </CNavItem>

                <CNavItem href="/contact">
                    <CIcon customClassName="nav-icon" icon={cilPeople} />
                    Contact
                </CNavItem>

            </CSidebarNav>

        </CSidebar>
    )
}

export default SidebarComp