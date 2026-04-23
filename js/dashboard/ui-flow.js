
import { saveToLocal } from "./crud-flow.js"
import { elements, state } from "./core.js";

const tinhTongLuong = (nv) => {
  if (nv.chucVu === "Sếp") return nv.luongCB * 3;
  if (nv.chucVu === "Trưởng phòng") return nv.luongCB * 2;
  return nv.luongCB;
};

const xepLoaiNV = (nv) => {
  if (nv.gioLam >= 192) return "Xuất sắc";
  if (nv.gioLam >= 176) return "Giỏi";
  if (nv.gioLam >= 160) return "Khá";
  return "Trung bình";
};

export const renderDanhSachNV = (list = state.danhSachNV) => {
  const rows = list.map(
    (nv) =>
      `
        <tr>
            <td>${nv.taiKhoan}</td>
            <td>${nv.hoTen}</td>
            <td>${nv.email}</td>
            <td>${nv.ngayLamViec}</td>
            <td>${nv.chucVu}</td>
            <td>${tinhTongLuong(nv).toLocaleString()}</td>
            <td>${xepLoaiNV(nv)}</td>
            <td>
               <div class="d-flex justify-content-center" style="gap:6px; white-space: nowrap;">
                   <button class="btn btn-warning btn-sm mr-1 text-white" 
                   onclick="window.suaNV('${nv.taiKhoan}')">
                   Sửa
                   </button>
                   <button class="btn btn-danger btn-sm" 
                   onclick="window.xoaNV('${nv.taiKhoan}')">
                    Xóa
                   </button>
                </div>
            </td>
        </tr>
        `,
  );

  elements.tableDanhSachNV.innerHTML = rows.join("");
};

window.xoaNV = function (taiKhoan) {
  state.danhSachNV = state.danhSachNV.filter(
    (nv) => nv.taiKhoan !== taiKhoan
  )
  saveToLocal()
  renderDanhSachNV()
}


window.suaNV = function (taiKhoan) {
    const nv = state.danhSachNV.find(nv => nv.taiKhoan === taiKhoan)

    elements.titleModel.innerText = "Cập nhật nhân viên"
    elements.btnTaoNVModal.style.display = "none"
    elements.btnCapNhat.style.display = "inline-block"
    elements.taiKhoan.value = nv.taiKhoan
    elements.hoTen.value = nv.hoTen
    elements.email.value = nv.email
    elements.matKhau.type = "text"
    elements.matKhau.value = nv.matKhau
    elements.ngayLam.value = nv.ngayLamViec
    elements.chucVu.value = nv.chucVu
    elements.luongCB.value = nv.luongCB
    elements.gioLam.value = nv.gioLam
    elements.taiKhoan.disabled = true
    state.editingNV = taiKhoan

    $("#myModal").modal("show")
}