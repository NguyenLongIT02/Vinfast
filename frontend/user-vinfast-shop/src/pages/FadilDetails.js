import React, { useState, useEffect } from 'react';
import Menu from "../components/Menus/Menu";
import '../styles/FadilDetail.css';
import FadilImage2 from '../assets/fadil2.jpg'; // Import ảnh từ src/assets
import FadilImage3 from '../assets/fadil3.jpg'; // Import ảnh từ src/assets
import FadilNoithat from '../assets/fadilnt.jpg'; // Import ảnh từ src/assets
import Footer from "../components/Footers/Footer";

const FadilDetails = () => {
    const [car, setCar] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8000/cars')
            .then(response => response.json())
            .then(data => {
                const fadilCar = data.find(car => car.MaXe === 'FADIL');
                setCar(fadilCar);
            })
            .catch(error => console.error('Error:', error));
        window.scrollTo(0, 0);
    }, []);

    if (!car) {
        return <div>Loading...</div>;
    }

    return (
        <div className="fadil-container">
            <Menu /> {/* Thêm Menu */}
            <div className="fadil-technical-specs">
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
            <div className="fadil-video">
                <h1>THIẾT KẾ NGOẠI THẤT</h1>
                <h1>HIỆN ĐẠI & NĂNG ĐỘNG</h1>
                <p>Các đường nét thiết kế mang hơi thở châu Âu hòa quyện cùng những điểm nhấn đặc trưng của tinh thần Việt tạo nên một mẫu hatchback lý tưởng cho đô thị, nhỏ gọn và thông minh, sẵn sàng chinh phục mọi cung đường thành phố.</p>
                <img src={FadilImage2} alt="VinFast Fadil" className="fadil-description-image" />
            </div>
            <div className="fadil-description">
                <h1>ĐỘNG CƠ & CÔNG NGHỆ</h1>
                <h1>AN TOÀN & THÔNG MINH</h1>
                <p>Tự tin lướt qua mọi con phố, an tâm trên những hành trình dài với động cơ 1.4L cùng hàng loạt tích hợp công nghệ thông minh và tiện dụng giúp tăng cường trải nghiệm lái. Hơn hết là hệ thống an toàn vượt trội nhất phân khúc, cho bạn vững tay lái trên mọi cung đường.</p>
                <img src={FadilImage3} alt="VinFast Fadil" className="fadil-description-image" />
            </div>
            <div className="fadil-detailed-info">
                <div className="fadil-info-main">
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
                <div className="fadil-info-side">
                    <img src={car.HinhAnhKhac} alt="VinFast Fadil" className="fadil-detailed-info-image" />
                </div>
            </div>
            <div className="fadil-interior-images">
                <h2>THIẾT KẾ NỘI THẤT</h2>
                <h2>THOẢI MÁI & TIỆN DỤNG</h2>
                <p>Chú trọng trải nghiệm của người dùng, Fadil mang đến khoang ngồi thoải mái bên trong một kích cỡ nhỏ gọn và đậm chất đô thị. Đồng thời tích hợp hệ thống tiện ích tiện dụng, hỗ trợ tối đa cho hành khách trên xe.</p>
                <img src={FadilNoithat} alt="Nội thất Fadil" />
            </div>
            <Footer />
        </div>
    );
};

export default FadilDetails;