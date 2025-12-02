import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "./Slider2.css";

const Slider2 = () => {
  const navigate = useNavigate();
  const [carInfo, setCarInfo] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8081/api/products/detail')
      .then(response => response.json())
      .then(data => {
        // Lọc và chỉ giữ lại các xe điện VinFast
        const electricCars = data.data.filter(car => ['VinFast VF 3', 'VinFast VF 5', 'VinFast VF 6', 'VinFast VF 7', 'VinFast VF 8', 'VinFast VF 9', 'VinFast VF e34'].includes(car.MaXe));
        
        // Map ảnh đã import vào dữ liệu xe
        const carsWithImages = electricCars.map(car => {
          switch(car.MaXe) {
            case 'VinFast VF 3':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF3', buyLink: '/buy/vf3' };
            case 'VinFast VF 5':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF5', buyLink: '/buy/vf5' };
            case 'VinFast VF 6':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF6', buyLink: '/buy/vf6' };
            case 'VinFast VF 7':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF7', buyLink: '/buy/vf7' };
            case 'VinFast VF 8':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF8', buyLink: '/buy/vf8' };
            case 'VinFast VF 9':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/VinFastVF9', buyLink: '/buy/vf9' };
            case 'VinFast VF e34':
              return { ...car, HinhAnh: car.HinhAnh, detailsLink: '/car/vfe34', buyLink: '/buy/vfe34' };
            default:
              return car;
          }
        });
        setCarInfo(carsWithImages);
      })
      .catch(error => console.error('Error:', error));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    prevArrow: (
      <button className="slick-prev">
        <span>&#9664;</span>
      </button>
    ),
    nextArrow: (
      <button className="slick-next">
        <span>&#9654;</span>
      </button>
    ),
  };

  const handleDetailsClick = (link) => {
    navigate(link);
  };

  const handleBuyClick = (car) => {
    navigate(`/buy/${car.MaXe}`);
  };

  return (
    <div className="slider-container slider-2">
      <Slider {...settings}>
        {carInfo.map((car, index) => (
          <div className="slide-content" key={index}>
            <img src={car.HinhAnh} alt={car.MaXe} />
            <div className="slider-car-info">
              <h2>{car.MaXe}</h2>
              <p><strong>Dòng xe:</strong> {car.KieuXe} </p>
              <p><strong>Quãng đường:</strong> {car.TamDiChuyen} km</p>
              <p><strong>Số chỗ ngồi:</strong> {car.SoGhe}</p>
              <p><strong>Giá:</strong> {Number(car.Gia.replace(/\./g, '')).toLocaleString()} VND</p>
              <button className="details-button" onClick={() => handleDetailsClick(car.detailsLink)}>Xem Chi Tiết</button>
              <button className="buy-button" onClick={() => handleBuyClick(car)}>Mua xe</button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Slider2;