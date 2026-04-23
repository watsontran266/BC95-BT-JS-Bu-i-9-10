export const state = {
    danhSachNV: [
        {
            taiKhoan: "1234",
            hoTen: "Nguyễn Văn A",
            email: "nguyen.van.a@email.com",
            matKhau: "Abcd@123",
            ngayLamViec: "01/01/2020",
            chucVu: "Nhân viên",
            luongCB: 5000000,
            gioLam: 180
        }
    ],
    editingNV: null
}

export const elements = {}

export const setElements = () => {
    elements.taiKhoan = document.getElementById("tknv")
    elements.hoTen = document.getElementById("name")
    elements.email = document.getElementById("email")
    elements.matKhau = document.getElementById("password")
    elements.ngayLam = document.getElementById("datepicker")
    elements.luongCB = document.getElementById("luongCB")
    elements.chucVu = document.getElementById("chucvu")
    elements.gioLam = document.getElementById("gioLam")
    elements.btnThemNV = document.getElementById("btnThem")
    elements.btnTaoNVModal = document.getElementById("btnThemNV")
    elements.btnCapNhat = document.getElementById("btnCapNhat")
    elements.tableDanhSachNV = document.getElementById("tableDanhSach")
    elements.modal = document.getElementById("myModal")
    elements.titleModel = document.getElementById("header-title")
}