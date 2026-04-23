
import { elements, state } from "./core.js";
import { renderDanhSachNV } from "./ui-flow.js";

const getFormData = () => {
  return {
    taiKhoan: elements.taiKhoan.value.trim(),
    hoTen: elements.hoTen.value.trim(),
    email: elements.email.value.trim(),
    matKhau: elements.matKhau.value.trim(),
    ngayLamViec: elements.ngayLam.value.trim(),
    chucVu: elements.chucVu.value.trim(),
    luongCB: Number(elements.luongCB.value),
    gioLam: Number(elements.gioLam.value),
  };
};

export const themNV = () => {
  const newNV = getFormData();

  if (!validateForm(newNV)) {
    return;
  }


  state.danhSachNV.push(newNV);

  saveToLocal();

  renderDanhSachNV();

  $("#myModal").modal("hide");
};

const showError = (id, message) => {
  const el = document.getElementById(id);
  el.innerText = message;
  el.style.display = "block";   
};

const clearError = (id) => {
  const el = document.getElementById(id);
  el.innerText = "";
  el.style.display = "none";    
};

const validateForm = (nv) => {
  let isValid = true;


  // ===== TÀI KHOẢN =====
  if (
    nv.taiKhoan === "" ||
    isNaN(nv.taiKhoan) ||
    nv.taiKhoan.length < 4 ||
    nv.taiKhoan.length > 6
  ) {
    console.error("Sai taiKhoan");
    showError("tbTKNV", "Tài khoản phải 4-6 ký số");
    isValid = false;
  } else {
    clearError("tbTKNV");
  }

  // ===== HỌ TÊN =====
  if (nv.hoTen === "" || !/^[a-zA-ZÀ-ỹ\s]+$/.test(nv.hoTen)) {
    showError("tbTen", "Tên chỉ chứa chữ");
    isValid = false;
  } else {
    clearError("tbTen");
  }

  // ===== EMAIL =====
  if (nv.email === "" || !/^\S+@\S+\.\S+$/.test(nv.email)) {
    showError("tbEmail", "Email không hợp lệ");
    isValid = false;
  } else {
    clearError("tbEmail");
  }

  // ===== MẬT KHẨU =====
  if (
    nv.matKhau === "" ||
    !/^(?=.*\d)(?=.*[A-Z])(?=.*\W)[^\s]{6,10}$/.test(nv.matKhau)
  ) {
    showError(
      "tbMatKhau",
      "Mật khẩu 6-10 ký tự, có số, chữ hoa, ký tự đặc biệt",
    );
    isValid = false;
  } else {
    clearError("tbMatKhau");
  }

  // ===== LƯƠNG =====
  if (isNaN(nv.luongCB) || nv.luongCB < 1000000 || nv.luongCB > 20000000) {
    showError("tbLuongCB", "Lương phải từ 1tr - 20tr");
    isValid = false;
  } else {
    clearError("tbLuongCB");
  }

  // ===== CHỨC VỤ =====
  if (nv.chucVu === "Chọn chức vụ") {
    showError("tbChucVu", "Vui lòng chọn chức vụ");
    isValid = false;
  } else {
    clearError("tbChucVu");
  }

  // ===== GIỜ LÀM =====
  if (isNaN(nv.gioLam) || nv.gioLam < 80 || nv.gioLam > 200) {
    console.log("Sai gioLam");
    showError("tbGiolam", "Giờ làm từ 80 - 200");
    isValid = false;
  } else {
    clearError("tbGiolam");
  }

  return isValid;
};

export const capNhatNV = () => {
  const updatedNV = getFormData();

  if (!validateForm(updatedNV)) return;

  const index = state.danhSachNV.findIndex(
    (nv) => nv.taiKhoan === state.editingNV,
  );

  state.danhSachNV[index] = updatedNV;

  elements.taiKhoan.disabled = false;
  state.editingNV = null;

  saveToLocal();
  renderDanhSachNV();
  $("#myModal").modal("hide");
};

const saveToLocal = () => {
  localStorage.setItem("DSNV", JSON.stringify(state.danhSachNV));
};

export const loadFromLocal = () => {
  const data = localStorage.getItem("DSNV");
  if (data) state.danhSachNV = JSON.parse(data);
};

export { saveToLocal };
