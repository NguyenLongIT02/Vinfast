import React, { useEffect, useState } from "react";

function Conclusion({ selectedCar }) {
  const [carData, setCarData] = useState([]); // Khởi tạo state để lưu trữ dữ liệu xe

  useEffect(() => {
    // Lấy dữ liệu từ API khi component được render
    fetch('http://localhost:8081/api/products/detail')
      .then(response => response.json())
      .then(data => setCarData(data.data)) // Lưu dữ liệu vào state carData
      .catch(error => console.error('Error:', error));
  }, []); // Chỉ gọi khi component mount

  if (!selectedCar.car1 && !selectedCar.car2 && !selectedCar.car3) {
    // Nếu không có xe nào được chọn, không hiển thị phần kết luận
    return null;
  }

  const carDetails = {
    car1: carData.find(car => car.MaXe === selectedCar.car1),
    car2: carData.find(car => car.MaXe === selectedCar.car2),
    car3: carData.find(car => car.MaXe === selectedCar.car3)
  };

  const compareSpec = (spec, cars) => {
    const values = cars.map(car => {
      if (spec === 'Gia') {
        return Number(car[spec].replace(/\./g, ''));
      }
      return Number(car[spec]);
    }).filter(value => !isNaN(value));
    return {
      highest: values.length ? Math.max(...values) : null,
      lowest: values.length ? Math.min(...values) : null
    };
  };

  const getStrengthsAndWeaknesses = (car, specComparison) => {
    if (!car) return { strengths: [], weaknesses: [], common: [] };

    const strengths = [];
    const weaknesses = [];
    const common = [];

    if (car.TocDoToiDa) {
      const tocDoToiDa = Number(car.TocDoToiDa);
      if (tocDoToiDa === specComparison.TocDoToiDa.highest) {
        strengths.push("Công suất tối đa cao nhất");
      } else if (tocDoToiDa === specComparison.TocDoToiDa.lowest) {
        weaknesses.push("Công suất tối đa thấp nhất");
      } else {
        common.push("Công suất tối đa ở mức trung bình");
      }
    }

    if (car.ThoiGianTangToc) {
      const thoiGianTangToc = Number(car.ThoiGianTangToc);
      if (thoiGianTangToc === specComparison.ThoiGianTangToc.lowest) {
        strengths.push("Thời gian tăng tốc nhanh nhất");
      } else if (thoiGianTangToc === specComparison.ThoiGianTangToc.highest) {
        weaknesses.push("Thời gian tăng tốc chậm nhất");
      } else {
        common.push("Thời gian tăng tốc ở mức trung bình");
      }
    }

    if (car.TamDiChuyen) {
      const tamDiChuyen = Number(car.TamDiChuyen);
      if (tamDiChuyen === specComparison.TamDiChuyen.highest) {
        strengths.push("Tầm di chuyển dài nhất");
      } else if (tamDiChuyen === specComparison.TamDiChuyen.lowest) {
        weaknesses.push("Tầm di chuyển ngắn nhất");
      } else {
        common.push("Tầm di chuyển ở mức trung bình");
      }
    }

    if (car.TienNghi) strengths.push("Nhiều tiện nghi");

    if (car.Gia) {
      const gia = Number(car.Gia.replace(/\./g, '')); // Chuyển đổi giá thành số
      if (gia === specComparison.Gia.lowest) {
        strengths.push("Giá cả hợp lý nhất");
      } else if (gia === specComparison.Gia.highest) {
        weaknesses.push("Giá cao nhất");
      } else {
        common.push("Giá ở mức trung bình");
      }
    }

    return { strengths, weaknesses, common };
  };

  const specsToCompare = ['TocDoToiDa', 'ThoiGianTangToc', 'TamDiChuyen', 'Gia'];
  const specComparison = {};
  specsToCompare.forEach(spec => {
    specComparison[spec] = compareSpec(spec, Object.values(carDetails).filter(car => car));
  });

  return (
    <div className="conclusion">
      <h3>Kết luận</h3>
      <p>Dưới đây là một số gợi ý dựa trên các xe mà bạn đã chọn:</p>
      <ul>
        {Object.entries(carDetails).map(([key, car]) => (
          car && (
            <li key={key}>
              <strong>{car.MaXe}:</strong>
              <ul>
                {getStrengthsAndWeaknesses(car, specComparison).strengths.map((strength, index) => (
                  <li key={`strength-${index}`} className="strength">{strength}</li>
                ))}
                {getStrengthsAndWeaknesses(car, specComparison).weaknesses.map((weakness, index) => (
                  <li key={`weakness-${index}`} className="weakness"><span>{weakness}</span></li>
                ))}
                {getStrengthsAndWeaknesses(car, specComparison).common.map((common, index) => (
                  <li key={`common-${index}`} className="common">{common}</li>
                ))}
              </ul>
            </li>
          )
        ))}
      </ul>
      <p>Chọn xe phù hợp nhất với nhu cầu và sở thích của bạn!</p>
    </div>
  );
}

export default Conclusion;