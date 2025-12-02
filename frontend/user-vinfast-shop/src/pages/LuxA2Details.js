import React, { useState, useEffect } from "react";
import Menu from "../components/Menus/Menu";
import "../styles/LuxA2Detail.css";
import LuxA2Image1 from "../assets/luxa2.0-2.jpg"; // Import ảnh từ src/assets
import LuxA2Image2 from "../assets/luxa2.0-3.jpg"; // Import ảnh từ src/assets
import LuxA2Noithat from "../assets/luxa2.0-nt.webp"; // Import ảnh từ src/assets
import Footer from "../components/Footers/Footer";

const LuxA2Details = () => {
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8081/api/products/detail")
      .then((response) => response.json())
      .then((data) => {
        const luxa2Car = data.data.find(
          (car) => car.MaXe === "VinFast Lux A2.0"
        );
        setCar(luxa2Car);
      })
      .catch((error) => console.error("Error:", error));
    window.scrollTo(0, 0);
  }, []);

  if (!car) {
    return <div>Loading...</div>;
  }

  return (
    <div className="luxa2-container">
      <Menu /> {/* Thêm Menu */}
      <div className="luxa2-technical-specs">
        <h1>VẬN HÀNH MẠNH MẼ!</h1>
        <ul>
          <li>
            <strong>Dòng xe:</strong>
            <span>{car.KieuXe}</span>
          </li>
          <li>
            <strong>Quãng đường di chuyển (chuẩn NEDC):</strong>
            <span>{car.TamDiChuyen} km</span>
          </li>
          <li>
            <strong>Công suất tối đa:</strong>
            <span>{car.CongSuatToiDa}</span>
          </li>
          <li>
            <strong>Mô men xoắn cực đại:</strong>
            <span>{car.MoMenXoanCucDai}</span>
          </li>
        </ul>
      </div>
      <div className="luxa2-video">
        <h1>THIẾT KẾ NGOẠI THẤT</h1>
        <h1>KHỎE KHOẮN & SANG TRỌNG</h1>
        <p>
          Sự kết hợp giữa dáng vẻ khỏe khoắn và cấu trúc hoàn hảo của ngoại thất
          tạo nên điểm nhấn sang trọng nhưng vẫn đầy tinh tế cho LUX A2.0, thổi
          làn gió mới vào thiết kế đặc hữu của dòng sedan thông thường.
        </p>
        <img
          src={LuxA2Image1}
          alt="VinFast Lux A2.0"
          className="luxa2-description-image"
        />
      </div>
      <div className="luxa2-description">
        <h1>ĐỘNG CƠ & CÔNG NGHỆ</h1>
        <h1>MẠNH MẼ & ÊM ÁI</h1>
        <p>
          Sức mạnh 228 mã lực từ khối động cơ 2.0L tăng áp, kết hợp cùng hộp số
          tự động 8 cấp ZF và hàng loạt công nghệ an toàn tiên tiến, LUX A 2.0
          mang đến khả năng vận hành chắc chắn, tự tin cùng chủ nhân chinh phục
          những cột mốc thành công.
        </p>
        <img
          src={LuxA2Image2}
          alt="VinFast Lux A2.0"
          className="luxa2-description-image"
        />
      </div>
      <div className="luxa2-detailed-info">
        <div className="luxa2-info-main">
          <h2>Thông tin chi tiết</h2>
          <p>Động cơ: {car.DongCo}</p>
          <p>Kích thước: {car.KichThuoc}</p>
          <p>Tốc độ tối đa: {car.TocDoToiDa} km/h</p>
          <p>Thời gian tăng tốc: {car.ThoiGianTangToc} giây</p>
          <p>Dung tích pin/xăng: {car.DungTichPin_Xang}</p>
          <p>Số ghế: {car.SoGhe}</p>
          <p>Tiện nghi: {car.TienNghi}</p>
          <p>Giá: {car.Gia.toLocaleString()} VND</p>
        </div>
        <div className="luxa2-info-side">
          <img
            src={car.HinhAnhKhac}
            alt="VinFast Lux A2.0"
            className="luxa2-detailed-info-image"
          />
        </div>
      </div>
      <div className="luxa2-interior-images">
        <h2>THIẾT KẾ NỘI THẤT</h2>
        <h2>TIỆN NGHI & ĐẲNG CẤP</h2>
        <p>
          Chất liệu sang trọng, trau chuốt trong từng chi tiết, trang bị tiện
          nghi tiên tiến, tất cả làm nên một không gian đẳng cấp dành cho người
          lái và hành khách trên LUX A2.0.
        </p>
        <img src={LuxA2Noithat} alt="Nội thất Lux A2.0" />
      </div>
      <Footer />
    </div>
  );
};

export default LuxA2Details;
