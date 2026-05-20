import api from './axios';

// Create Project
export const createProject = async (data) => {

    return await api.post(
        "/project/v1/create",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Get Project
export const getProjects = async () => {

    return await api.get("/project/v1");
};

// Update Project
export const updateProject = async (id, data) => {

    return await api.put(
        `/project/v1/${id}`,
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Delete by Id Project
export const deleteProject = async (id) => {

    return await api.delete(`/project/v1/${id}`);
};