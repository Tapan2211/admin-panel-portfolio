import api from './axios';

// Create Testimonial
export const createTestimonial = async (data) => {

    return await api.post(
        "/testimonial/v1/create",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Get Testimonial
export const getTestimonials = async () => {

    return await api.get("/testimonial/v1");
};

//Delete by Id Testimonial
export const deleteTestimonial = async (id) => {

    return await api.delete(`/testimonial/v1/${id}`);
};