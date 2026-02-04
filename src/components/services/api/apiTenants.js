import apiInstance from "./index";

export const getTenants = async () => {
  return await apiInstance.get("/tenants");
};
