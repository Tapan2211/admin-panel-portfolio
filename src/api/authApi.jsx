import api from "./axios"

//Register 
export const registerUser = async (data) => {
    return api.post('/auth/v1/register', data);
}

//Login
export const loginUser = (data) => {
    return api.post('/auth/v1/login', data);
}
