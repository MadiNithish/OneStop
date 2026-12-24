import api from "./api";
export const registerUser = async (data) => (await api.post("/users/register", data)).data;
export const loginUser = async (data) => (await api.post("/users/login", data)).data;
export const getUserProfile = async () => (await api.get("/users/profile")).data;
export const updateUserProfile = async (data) => (await api.put("/users/profile", data)).data;
export const deleteUserAccount = async () => (await api.delete("/users/profile")).data;
