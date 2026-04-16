/**Bài tập 1: Tính lương nhân viên
 * Mô hình 3 khối:
 * Đầu vào: + Lương 1 ngày (100.000 theo đề bài)
 *          + Số ngày làm (User nhập)
 * Xử lý: Lương = Lương 1 ngày * số ngày làm
 *        Tạo biến luong_1_Ngay và so_Ngay_Lam
 *        Tạo biến TongLuong = luong_1_Ngay * so_Ngay_Lam
 *        Tạo biến result (rs) thiết kế câu thông báo
 * Đầu ra: Xuất tổng lương ra màn hình thông qua thẻ p
 */
let btnTinhLuong = document.getElementById("btnTinhLuong");
btnTinhLuong.onclick = function(){
    let luong_1_Ngay = document.getElementById("luong1Ngay").value;
    let so_Ngay_Lam = document.getElementById("soNgayLam").value;
    let TongLuong = luong_1_Ngay * so_Ngay_Lam;
    console.log(TongLuong);
    let rs_1 = "Tổng lương là: " + TongLuong;
    let pInFo_1 = document.getElementById("pInFo_1");
    pInFo_1.innerText = rs_1;
}

/**Bài tập 2: Tính giá trung bình
 * Mô hình 3 khối:
 * Đầu vào: 5 số thực a, b, c, d, e (User nhập)
 * Xử lý: + Số trung bình bằng tổng 5 số thực chia cho 5
 *        + Tạo 5 biến soThuc_a, b, c, d, e
 *        + convert kiểu dữ liệu từ string sang number
 *        + Tạo biến tong5SoThuc tính tổng 5 số
 *        + Tạo biến soTB = tong5SoThuc/5
 *        + Tạo biến result (rs) thiết kế câu thông báo
 * Đầu ra: Xuất số trung bình ra màn hình thông qua thẻ p
 */
let btnSoTB = document.getElementById("btnSoTB");
btnSoTB.onclick = function(){
let soThuc_a = document.getElementById("soThuc_a").value;
let soThuc_b = document.getElementById("soThuc_b").value;
let soThuc_c = document.getElementById("soThuc_c").value;
let soThuc_d = document.getElementById("soThuc_d").value;
let soThuc_e = document.getElementById("soThuc_e").value;
soThuc_a = Number(soThuc_a);
soThuc_b = Number(soThuc_b);
soThuc_c = Number(soThuc_c);
soThuc_d = Number(soThuc_d);
soThuc_e = Number(soThuc_e);
let tong5SoThuc = soThuc_a + soThuc_b + soThuc_c + soThuc_d + soThuc_e;
let soTB = tong5SoThuc / 5;
console.log(soTB);
let rs_2 = "Số trung bình là: " + soTB;
let pInFo_2 = document.getElementById("pInFo_2");
pInFo_2.innerText = rs_2;
}

/**Bài tập 3: Quy đổi tiền
 * Mô hình 3 khối:
 * Đầu vào: + Giá đồng USD (23.500 theo đề bài)
 *          + Số tiền cần quy đổi từ vnđ sang USD (User nhập)
 * Xử lý: + Số tiền quy đổi bằng số đồng USD nhân cho giá đồng USD là 23.500
 *        + Tạo biến dongUSD để nhập số đồng USD cần quy đổi
 *        + Tạo biến giaUSD là giá trị của 1 đồng USD
 *        + Tạo biến QuyDoi = dongUSD * giaUSD để tính ra số tiền sau quy đổi
 *        + Tạo biến result (rs) thiết kế câu thông báo
 * Đầu ra: Xuất số tiền quy đổi ra màn hình thông qua thẻ p
 */
let btnDoiTien = document.getElementById("btnDoiTien");
btnDoiTien.onclick = function(){
    let dongUSD = document.getElementById("dongUSD").value;
    let giaUSD = document.getElementById("giaUSD").value;
    let QuyDoi = dongUSD * giaUSD;
    console.log(QuyDoi);
    let rs_3 = "Số tiền quy đổi là: " + QuyDoi + " vnđ";
    let pInFo_3 = document.getElementById("pInFo_3");
    pInFo_3.innerText = rs_3;
}

/**Bài tập 4: Tính diện tích, chu vi hình chữ nhật
 * Mô hình 3 khối:
 * Đầu vào: + Chiều dài hình chữ nhật (User nhập)
 *          + Chiều dài rộng chữ nhật (User nhập)
 * Xử lý: + Chu vi hình chữ nhật bằng chiều dài cộng chiều rộng và diện tích hình chữ nhật bằng chiều dài nhân chiều rộng tất cả nhân 2
 *        + Tạo biến chieuDai và chieuRong
 *        + convert kiểu dữ liệu từ string sang number
 *        + Tạo biến TongCDvaCR = chieuDai + chieuRong để tính tổng 2 cạnh
 *        + Tạo biến ChuVi = TongCDvaCR * 2 để tính chu vi
 *        + Tạo biến DienTich = chieuDai + chieuRng để tính diện tích
 *        + Tạo biến result (rs) thiết kế câu thông báo
 * Đầu ra: Xuất chu vi và diện tích ra màn hình thông qua thẻ p
 */
let btnCVvaDT = document.getElementById("btnCVvaDT");
btnCVvaDT.onclick = function(){
let chieuDai = document.getElementById("chieuDai").value;
let chieuRong = document.getElementById("chieuRong").value;
chieuDai = Number(chieuDai);
chieuRong = Number(chieuRong);
let TongCDvaCR = chieuDai + chieuRong;
let ChuVi = TongCDvaCR * 2;
let DienTich = chieuDai * chieuRong;
console.log(ChuVi,DienTich);
let rs_4 = "Chu vi là: " + ChuVi + "; Diện tích là: " +DienTich;
let pInFo_4 = document.getElementById("pInFo_4");
pInFo_4.innerText = rs_4;
}

/**Bài tập 5: Tính tổng 2 ký số
 * Mô hình 3 khối:
 * Đầu vào: Số n có 2 chữ số (User nhập)
 * Xử lý: + Tạo biến hangChuc = lấy n chia hết cho 10 (n/10)
 *        + Làm tròn hangChu: hangChuc = Math.floor(hangChuc)
 *        + Tạo biến hangDv = lấy n chia lấy dư cho 10 (n%10)
 *        + Tạo biến tong2KySo = hangChuc + hangDV
 *        + Tạo biến result (rs) thiết kế câu thông báo
 * Đầu ra: Xuất tổng 2 ký số ra màn hình thông qua thẻ p
 */
let btnKyso = document.getElementById("btnKyso");
btnKyso.onclick = function(){
    let so2ChuSo = document.getElementById("so2ChuSo").value;
    let hangChuc = Math.floor(so2ChuSo/10);
    let hangDV = so2ChuSo % 10;
    let tong2KySo = hangChuc + hangDV;
    let rs_5 = "Tổng 2 ký số là: " + tong2KySo;
    let pInFo_5 = document.getElementById("pInFo_5")
    pInFo_5.innerText = rs_5;
}