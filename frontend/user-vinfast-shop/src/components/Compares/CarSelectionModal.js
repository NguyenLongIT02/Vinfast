import React, { useState } from "react";

function CarSelectionModal({ selectedCar, onCarSelection, onClose }) {
  const [selectedCars, setSelectedCars] = useState(selectedCar);

  // Dữ liệu cố định
  const carOptions = [
    { MaXe: 'FADIL', KieuXe: 'Xăng' },
    { MaXe: 'LUX A2.0', KieuXe: 'Xăng' },
    { MaXe: 'LUX SA2.0', KieuXe: 'Xăng' },
    { MaXe: 'VF 3', KieuXe: 'Điện' },
    { MaXe: 'VF 5', KieuXe: 'Điện' },
    { MaXe: 'VF 6', KieuXe: 'Điện' },
    { MaXe: 'VF 7', KieuXe: 'Điện' },
    { MaXe: 'VF 8', KieuXe: 'Điện' },
    { MaXe: 'VF 9', KieuXe: 'Điện' },
    { MaXe: 'VF e34', KieuXe: 'Điện' },
  ];

  const totalSelected = Object.values(selectedCars).filter(Boolean).length;

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    setSelectedCars(prevState => {
      const newState = { ...prevState };
      if (checked) {
        newState[value] = value;
      } else {
        delete newState[value];
      }
      return newState;
    });
  };

  const handleApplySelection = () => {
    onCarSelection(selectedCars);
  };

  const electricCars = carOptions.filter(car => car.KieuXe === "Điện");
  const gasolineCars = carOptions.filter(car => car.KieuXe === "Xăng");

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>X</span>
        <h2>Chọn xe</h2>
        <div className="checkbox-list">
          <h3>Xe điện</h3>
          {electricCars.map((car, index) => (
            <div key={index}>
              <input
                type="checkbox"
                id={`electric-car-${index}`}
                value={car.MaXe}
                onChange={handleCheckboxChange}
                checked={!!selectedCars[car.MaXe]}
                disabled={totalSelected >= 3 && !selectedCars[car.MaXe]} // Vô hiệu hóa nếu đã chọn 3 xe
              />
              <label htmlFor={`electric-car-${index}`}>{car.MaXe}</label>
            </div>
          ))}
        </div>
        <div className="checkbox-list">
          <h3>Xe xăng</h3>
          {gasolineCars.map((car, index) => (
            <div key={index}>
              <input
                type="checkbox"
                id={`gasoline-car-${index}`}
                value={car.MaXe}
                onChange={handleCheckboxChange}
                checked={!!selectedCars[car.MaXe]}
                disabled={totalSelected >= 3 && !selectedCars[car.MaXe]} // Vô hiệu hóa nếu đã chọn 3 xe
              />
              <label htmlFor={`gasoline-car-${index}`}>{car.MaXe}</label>
            </div>
          ))}
        </div>
        <button onClick={handleApplySelection}>Xác nhận</button>
      </div>
    </div>
  );
}

export default CarSelectionModal;
