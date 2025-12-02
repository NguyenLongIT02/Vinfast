import React, { useState, useEffect } from "react";
import Menu from "../components/Menus/Menu";
import "../styles/LuxSA2Detail.css";
import LuxSA2Image1 from "../assets/luxsa2.0-1.png"; // Import ảnh từ src/assets
import LuxSA2Image2 from "../assets/luxsa2.0-2.jpg"; // Import ảnh từ src/assets
import LuxSA2Noithat from "../assets/luxsa2.0-nt.jpg"; // Import ảnh từ src/assets
import Footer from "../components/Footers/Footer";

const LuxSA2Details = () => {
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8081/api/products/detail")
      .then((response) => response.json())
      .then((data) => {
        const luxsa2Car = data.data.find(
          (car) => car.MaXe === "VinFast Lux A2.0"
        );
        setCar(luxsa2Car);
      })
      .catch((error) => console.error("Error:", error));
    window.scrollTo(0, 0);
  }, []);

  if (!car) {
    return <div>Loading...</div>;
  }

  return (
    <div className="luxsa2-container">
      <Menu /> {/* Thêm Menu */}
      <div className="luxsa2-technical-specs">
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
      <div className="luxsa2-video">
        <h1>THIẾT KẾ NGOẠI THẤT</h1>
        <h1>MẠNH MẼ & NĂNG ĐỘNG</h1>
        <p>
          Đột phá trong từng đường nét thiết kế, đón đầu xu hướng thời thượng
          nhưng vẫn mang đậm bản sắc Việt, LUX SA2.0 hứa hẹn trở thành một hiện
          tượng mới trên đường phố, chinh phục mọi ánh nhìn.
        </p>
        <img
          src={LuxSA2Image2}
          alt="VinFast Lux SA2.0"
          className="luxsa2-description-image"
        />
      </div>
      <div className="luxsa2-description">
        <h1>ĐỘNG CƠ & CÔNG NGHỆ</h1>
        <h1>MÃNH LIỆT CHINH PHỤC TỪNG CUNG ĐƯỜNG</h1>
        <p>
          Sức mạnh của động cơ kết hợp cùng hàng loạt công nghệ an toàn tiên
          tiến, LUX SA 2.0 mang đến khả năng vận hành ưu việt, hoàn toàn tự tin
          cùng chủ nhân rẽ lối tiên phong, dấn thân vào những cuộc chơi lớn,
          luôn nổi bật từ đường phố đô thị đến địa hình mang tính thách thức.
        </p>
        <img
          src={LuxSA2Image1}
          alt="VinFast Lux SA2.0"
          className="luxsa2-description-image"
        />
      </div>
      <div className="luxsa2-detailed-info">
        <div className="luxsa2-info-main">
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
        <div className="luxsa2-info-side">
          <img
            src={car.HinhAnhKhac}
            alt="VinFast Lux SA2.0"
            className="luxsa2-detailed-info-image"
          />
        </div>
      </div>
      <div className="luxsa2-interior-images">
        <h2>THIẾT KẾ NỘI THẤT</h2>
        <h2>LINH HOẠT & HIỆN ĐẠI</h2>
        <p>
          Khoang hành khách của LUX SA2.0 nổi bật với không gian rộng rãi, chất
          liệu nội thất cao cấp cùng nhiều tiện ích thông minh phục vụ người lái
          và hành khách.
        </p>
        <img src={LuxSA2Noithat} alt="Nội thất Lux SA2.0" />
      </div>
      <Footer />
    </div>
  );
};

export default LuxSA2Details;
