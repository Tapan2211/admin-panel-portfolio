import api from './axios';

// Create Skill
export const createSkill = async (data) => {

    return await api.post(
        "/skill/v1/create",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Get Testimonial
export const getSkills = async () => {

    return await api.get("/skill/v1");
};

//Delete by Id Testimonial
export const deleteSkill = async (id) => {

    return await api.delete(`/skill/v1/${id}`);
};