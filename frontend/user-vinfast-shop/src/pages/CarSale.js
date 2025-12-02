import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/CarSale.css';
import WelcomeSection from '../components/CarSale/WelcomeSection';
import CarList from '../components/CarSale/CarList';
import ConsultationSection from '../components/CarSale/ConsultationSection';
import Menu from "../components/Menus/Menu";

const CarSale = () => {
  const navigate = useNavigate();
  const [electricCars, setElectricCars] = useState([]);
  const [petrolCars, setPetrolCars] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8081/api/products/detail')
      .then(response => response.json())
      .then(data => {
        setElectricCars(data.data.filter(car => car.DongCo === 'Động cơ điện'));
        setPetrolCars(data.data.filter(car => car.KieuXe === 'Xăng'));
      })
      .catch(error => console.error('Error fetching car data:', error));
  }, []);

  const handleBuyClick = (car) => {
    navigate(`/buy/${car.MaXe}`);
  };

  return (
    <div>
      <Menu />
      <div>
        <WelcomeSection />
        <section id="models">
          <h2>Mẫu Xe Điện</h2>
          <CarList cars={electricCars} handleBuyClick={handleBuyClick} />
          <h2>Mẫu Xe Xăng</h2>
          <CarList cars={petrolCars} handleBuyClick={handleBuyClick} />
        </section>
        <ConsultationSection />
      </div>
    </div>
  );
};

export default CarSale;