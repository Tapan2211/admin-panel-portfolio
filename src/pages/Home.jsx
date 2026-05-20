import React, { useEffect, useState } from "react";
import {
    FaBlog,
    FaProjectDiagram,
    FaEnvelope,
    FaFilePdf,
    FaTools,
    FaCommentDots,
    FaArrowUp,
} from "react-icons/fa";

import {
    getBlogsCount,
    getProjectsCount,
    getContactsCount,
    getResumeCount,
    getSkillsCount,
    getTestimonialsCount,
} from "../api/dashboard";

function Dashboard() {

    const [dashboardData, setDashboardData] = useState({
        blogs: 0,
        projects: 0,
        contacts: 0,
        resumes: 0,
        skills: 0,
        testimonials: 0,
    });

    const [loading, setLoading] = useState(false);

    const localStorageData = localStorage.getItem('user');
    const user = localStorageData ? JSON.parse(localStorageData) : null;

    const userName = user?.name;
    console.log("userName :-", userName);

    // =========================
    // FETCH DASHBOARD DATA
    // =========================

    const getDashboardData = async () => {

        try {

            setLoading(true);

            const [
                blogsRes,
                projectsRes,
                contactsRes,
                resumesRes,
                skillsRes,
                testimonialsRes,
            ] = await Promise.all([
                getBlogsCount(),
                getProjectsCount(),
                getContactsCount(),
                getResumeCount(),
                getSkillsCount(),
                getTestimonialsCount(),
            ]);

            setDashboardData({
                blogs:
                    blogsRes.data.count ||
                    blogsRes.data.data?.length ||
                    0,

                projects:
                    projectsRes.data.count ||
                    projectsRes.data.data?.length ||
                    0,

                contacts:
                    contactsRes.data.count ||
                    contactsRes.data.data?.length ||
                    0,

                resumes:
                    resumesRes.data.count ||
                    resumesRes.data.data?.length ||
                    0,

                skills:
                    skillsRes.data.count ||
                    skillsRes.data.data?.length ||
                    0,

                testimonials:
                    testimonialsRes.data.count ||
                    testimonialsRes.data.data?.length ||
                    0,
            });

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        getDashboardData();
    }, []);

    // =========================
    // PROGRESS FUNCTION
    // =========================

    const calculateProgress = (count) => {

        const maxValue = 100;

        return Math.min((count / maxValue) * 100, 100);
    };

    // =========================
    // CARD DATA
    // =========================

    const cards = [
        {
            title: "Blogs",
            count: dashboardData.blogs,
            icon: <FaBlog />,
            color: "primary",
        },
        {
            title: "Projects",
            count: dashboardData.projects,
            icon: <FaProjectDiagram />,
            color: "success",
        },
        {
            title: "Resumes",
            count: dashboardData.resumes,
            icon: <FaFilePdf />,
            color: "warning",
        },
        {
            title: "Skills",
            count: dashboardData.skills,
            icon: <FaTools />,
            color: "info",
        },
        {
            title: "Testimonials",
            count: dashboardData.testimonials,
            icon: <FaCommentDots />,
            color: "secondary",
        },
        {
            title: "Contacts",
            count: dashboardData.contacts,
            icon: <FaEnvelope />,
            color: "danger",
        },
    ];


    // =========================
    // RECENT ACTIVITIES
    // =========================

    const activities = [
        "New Blog Added",
        "Project Updated",
        "New Contact Message",
        "Resume Uploaded",
        "New Testimonial Added",
    ];
    return (
        <div
            className="container-fluid min-vh-100 py-4"
            style={{
                background:
                    "linear-gradient(to right, #0f172a, #111827, #0f172a)",
            }}
        >

            {/* HEADER */}

            <div className="mb-5">

                <h2 className="text-white fw-bold">
                    Admin Dashboard
                </h2>

                <p className="text-secondary">
                    Welcome Back ,{userName} 👋
                </p>

            </div>

            {/* LOADING */}

            {
                loading && (
                    <div className="text-center text-white">
                        Loading...
                    </div>
                )
            }

            {/* CARDS */}

            <div className="row g-4">

                {
                    cards.map((item, index) => (

                        <div
                            className="col-xl-4 col-md-6"
                            key={index}
                        >

                            <div
                                className="card border-0 shadow-lg h-100"
                                style={{
                                    background: "#1e293b",
                                    borderRadius: "20px",
                                }}
                            >

                                <div className="card-body p-4">

                                    {/* TOP */}

                                    <div className="d-flex justify-content-between align-items-center mb-3">

                                        <div>

                                            <h6 className="text-secondary">
                                                {item.title}
                                            </h6>

                                            <h2 className="text-white fw-bold">
                                                {item.count}
                                            </h2>

                                        </div>

                                        <div
                                            className={`bg-${item.color} bg-opacity-25 text-${item.color} d-flex justify-content-center align-items-center`}
                                            style={{
                                                width: "60px",
                                                height: "60px",
                                                borderRadius: "15px",
                                                fontSize: "25px",
                                            }}
                                        >
                                            {item.icon}
                                        </div>

                                    </div>

                                    {/* PROGRESS */}

                                    <div className="progress mb-2" style={{ height: "10px" }}>

                                        <div
                                            className={`progress-bar bg-${item.color}`}
                                            role="progressbar"
                                            style={{
                                                width: `${calculateProgress(item.count)}%`,
                                            }}
                                        ></div>

                                    </div>

                                    <small className="text-secondary">
                                        {calculateProgress(item.count).toFixed(0)}%
                                        Completed
                                    </small>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>
    );

}

export default Dashboard;