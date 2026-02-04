import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function CreateRoomDialog({
  open,
  onOpenChange,
  handleSubmit,
  isEdit,
  name,
  setName,
  price,
  setPrice,
  status,
  setStatus,
  description,
  setDescription,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {isEdit ? "Chỉnh Sửa Phòng" : "Tạo Phòng Mới"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Tên phòng */}
          <div className="space-y-2">
            <Label>Tên Phòng *</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Phòng 101"
            />
          </div>

          {/* Giá + Trạng thái */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Giá Thuê/Tháng *</Label>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label>Trạng Thái *</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Còn Trống</SelectItem>
                  <SelectItem value="occupied">Đã Thuê</SelectItem>
                  <SelectItem value="maintenance">Bảo Trì</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Mô tả */}
          <div className="space-y-2">
            <Label>Mô Tả</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <Button onClick={handleSubmit} className="w-full">
            {isEdit ? "Cập Nhật Phòng" : "Tạo Phòng"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
