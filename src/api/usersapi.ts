import axios from "axios";

// ⚠️ Usa la IP de tu API Gateway (no del microservicio)
const API = "http://192.168.100.74:3000/users";
// Alternativas para testing:
// const API = "http://localhost:3000/users";
// const API = "http://10.0.2.2:3000/users"; // Para emulador Android

export const getUsers = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const addUser = async (user: { name: string; email: string }) => {
  const res = await axios.post(API, user);
  return res.data;
};

export const deleteUser = async (id: string) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};

export const updateUser = async (id: string, user: { name: string; email: string }) => {
  const res = await axios.put(`${API}/${id}`, user);
  return res.data;
};
















