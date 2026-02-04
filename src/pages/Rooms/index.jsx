import React from "react";
import HeaderRooms from "../../components/HeaderRooms";
import TableRooms from "../../components/TableRooms";
import CreateRoomDialog from "../../components/CreateRoomDialog";
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../../components/services/api/roomsService";

const Rooms = () => {
  const [rooms, setRooms] = React.useState([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  // ===== FORM STATE =====
  const [idRoom, setIdRoom] = React.useState(null);
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState(0);
  const [status, setStatus] = React.useState("available");
  const [description, setDescription] = React.useState("");

  const isEdit = Boolean(idRoom);

  const fetchRooms = async () => {
    try {
      const res = await getRooms();
      const data = res?.data?.data || res?.data || [];
      setRooms(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("❌ Lỗi lấy danh sách phòng:", error);
    }
  };

  React.useEffect(() => {
    fetchRooms();
  }, []);

  const resetForm = () => {
    setIdRoom(null);
    setName("");
    setPrice(0);
    setStatus("available");
    setDescription("");
  };


  // ===== XOÁ =====
  const handleDeleteRoom = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa phòng này?")) return;
    try {
      await deleteRoom(id);
      setRooms((prev) => prev.filter((r) => r._id !== id));
    } catch {
      alert("Không thể xóa phòng!");
    }
  };

  // ===== CREATE + EDIT =====
  const handleSubmit = async () => {
    if (!name || price <= 0) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      if (isEdit) {
        // EDIT
        await updateRoom(idRoom, {
          name,
          price,
          status,
          description,
        });
      } else {
        // CREATE
        await createRoom({
          name,
          price,
          status,
          description,
        });
      }

      await fetchRooms();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error("❌ Lỗi submit:", error);
      alert("Có lỗi xảy ra!");
    }
  };

  // mo dialog edit room
  const handleOpenEditRoom = (room) => {
    setIdRoom(room._id);
    setName(room.name);
    setPrice(room.price);
    setStatus(room.status);
    setDescription(room.description || "");
    setIsDialogOpen(true);
  };

  return (
    <div className="p-4 space-y-4">
      <HeaderRooms
        openCreateRoomDialog={() => {
          resetForm();
          setIsDialogOpen(true);
        }}
      />

      <TableRooms
        rooms={rooms}
        handleDeleteRoom={handleDeleteRoom}
        handleOpenEditRoom={handleOpenEditRoom}
      />

      <CreateRoomDialog
        open={isDialogOpen}
        onOpenChange={(val) => {
          if (!val) resetForm();
          setIsDialogOpen(val);
        }}
        handleSubmit={handleSubmit}
        isEdit={isEdit}
        name={name}
        setName={setName}
        price={price}
        setPrice={setPrice}
        status={status}
        setStatus={setStatus}
        description={description}
        setDescription={setDescription}
      />
    </div>
  );
};

export default Rooms;
