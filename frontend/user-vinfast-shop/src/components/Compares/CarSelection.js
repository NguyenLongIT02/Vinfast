import React, { useEffect, useState } from 'react';

const CarSelection = ({ onCarClick, selectedCar }) => {
  const [carData, setCarData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8081/api/products/detail')
      .then(response => response.json())
      .then(data => setCarData(data.data))
      .catch(error => console.error('Error:', error));
  }, []);

  return (
    <div className="car-selection">
      {carData.map(car => (
        <div key={car.id} onClick={() => onCarClick(car)}>
          {car.name}
        </div>
      ))}
    </div>
  );
};

export default CarSelection;