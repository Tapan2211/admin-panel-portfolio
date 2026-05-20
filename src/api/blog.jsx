import api from './axios';

// Create Blog
export const createBlog = async (data) => {

    return await api.post(
        "/blogs/v1/create",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Get Blog
export const getBlogs = async () => {

    return await api.get("/blogs/v1");
};

// Update Blog
export const updateBlog = async (id, data) => {

    return await api.put(
        `/blogs/v1/${id}`,
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
};

//Delete by Id Blog
export const deleteBlog = async (id) => {

    return await api.delete(`/blogs/v1/${id}`);
};