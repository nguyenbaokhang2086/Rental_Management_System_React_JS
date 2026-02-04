import apiInstance from "./index";

export const getBills = async () => {
  return await apiInstance.get("/bills");
};
