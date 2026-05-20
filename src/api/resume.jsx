import api from './axios';

// Create Resume
export const createResume = async (data) => {

    return await api.post(
        "/resume/v1/upload",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Get Testimonial
export const getResumes = async () => {

    return await api.get("/resume/v1");
};

//Delete by Id Testimonial
export const deleteResume = async (id) => {

    return await api.delete(`/resume/v1/${id}`);
};