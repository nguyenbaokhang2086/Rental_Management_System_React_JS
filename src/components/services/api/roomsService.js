import apiInstance from "./index";

export const getRooms = async () => {
  return await apiInstance.get("/rooms");
};
// tao rooms
export const createRoom = async (data) => {
  return await apiInstance.post("/rooms", data);
};

// create room
export const updateRoom = async (id, data) => {
  return await apiInstance.put(`/rooms?id=${id}`, data);
};

// delete room
export const deleteRoom = async (id) => {
  return await apiInstance.delete(`/rooms?id=${id}`);
};
