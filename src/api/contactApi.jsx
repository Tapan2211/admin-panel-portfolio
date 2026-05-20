import api from './axios';

//Get Contact
export const getContacts = async () => {

    return await api.get("/contact/v1");
};

//Get id by Contact
export const getSingleContact = async (id) => {

    return await api.get(`/contact/v1/${id}`);
};

//Delete by Id Contact
export const deleteContact = async (id) => {

    return await api.delete(`/contact/v1/${id}`);
};