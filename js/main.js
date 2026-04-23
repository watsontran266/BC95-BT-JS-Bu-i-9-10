import { elements, state, setElements } from "./dashboard/core.js"
import { themNV, capNhatNV, loadFromLocal } from "./dashboard/crud-flow.js"
import { renderDanhSachNV } from "./dashboard/ui-flow.js"

document.addEventListener("DOMContentLoaded", () => {

    setElements()

    loadFromLocal()
    renderDanhSachNV()

    const setAddMode = () => {
        elements.btnTaoNVModal.style.display = "inline-block"
        elements.btnCapNhat.style.display = "none"
    }


   
    elements.btnThemNV.addEventListener("click", () => {

        setAddMode()  

        elements.titleModel.innerText = "Thêm nhân viên"
        elements.taiKhoan.value = ""
        elements.hoTen.value = ""
        elements.email.value = ""
        elements.matKhau.value = ""       
        elements.ngayLam.value = ""
        elements.chucVu.value = "Chọn chức vụ"
        elements.luongCB.value = ""
        elements.gioLam.value = ""
        elements.taiKhoan.disabled = false
        state.editingNV = null

        
        document.querySelectorAll(".sp-thongbao").forEach(el => {
            el.innerText = ""
            el.style.display = "none"
        })

        $("#myModal").modal("show")
    })

    //  THÊM
    elements.btnTaoNVModal.addEventListener("click", () => {
        themNV()
    })

    // CẬP NHẬT
    elements.btnCapNhat.addEventListener("click", () => {
        capNhatNV()
    })

    // SEARCH
    document.getElementById("searchName").addEventListener("input", (e) => {

        const keyword = e.target.value.toLowerCase()

        const filtered = state.danhSachNV.filter(nv => {
            const xepLoai =
                nv.gioLam >= 192 ? "xuất sắc" :
                nv.gioLam >= 176 ? "giỏi" :
                nv.gioLam >= 160 ? "khá" :
                "trung bình"

            return xepLoai.includes(keyword)
        })

        renderDanhSachNV(filtered)
    })

})