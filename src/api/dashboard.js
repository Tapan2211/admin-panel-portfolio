import api from "./axios";

// Blogs
export const getBlogsCount = async () => {
    return await api.get("/blogs/v1");
};

// Projects
export const getProjectsCount = async () => {
    return await api.get("/project/v1");
};

// Contacts
export const getContactsCount = async () => {
    return await api.get("/contact/v1");
};

// Resume
export const getResumeCount = async () => {
    return await api.get("/resume/v1");
};

// Skills
export const getSkillsCount = async () => {
    return await api.get("/skill/v1");
};

// Testimonials
export const getTestimonialsCount = async () => {
    return await api.get("/testimonial/v1");
};