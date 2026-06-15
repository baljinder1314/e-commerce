import api from "../../services/api";

export const me = async () => {
  const res = await api.get(`/user`);
  return res.data;
};

export const registerUser = async (data) => {
  const formData = new FormData();

  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("password", data.password);
  formData.append("role", data.role);

  // avatar file
  formData.append("avatar", data.avatar[0]);

  const res = await api.post("/user/register", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const loginUser = async (data) => {
  const res = await api.post("/user/login", data);

  return res.data;
};