import apiInstance from "./index";

export const getSettings = async () => {
  return await apiInstance.get("/settings");
};

export const updateSettings = async (data) => {
  return await apiInstance.put(`/settings`, data);
};
