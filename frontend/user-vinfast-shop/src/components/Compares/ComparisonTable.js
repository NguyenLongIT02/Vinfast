import React from "react";

function ComparisonTable({ selectedCar, carData }) {
  const car1Details = carData.find(car => car.MaXe === selectedCar.car1);
  const car2Details = carData.find(car => car.MaXe === selectedCar.car2);
  const car3Details = carData.find(car => car.MaXe === selectedCar.car3);

  return (
    <div className="comparison-table">
      <table>
        <thead>
          <tr>
            <th>Tính năng</th>
            <th>{car1Details?.MaXe}</th>
            <th>{car2Details?.MaXe}</th>
            <th>{car3Details?.MaXe}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Động cơ</td>
            <td>{car1Details?.DongCo}</td>
            <td>{car2Details?.DongCo}</td>
            <td>{car3Details?.DongCo}</td>
          </tr>
          <tr>
            <td>Công suất tối đa</td>
            <td>{car1Details?.TocDoToiDa} km/h</td>
            <td>{car2Details?.TocDoToiDa} km/h</td>
            <td>{car3Details?.TocDoToiDa} km/h</td>
          </tr>
          <tr>
            <td>Số chỗ ngồi</td>
            <td>{car1Details?.SoGhe}</td>
            <td>{car2Details?.SoGhe}</td>
            <td>{car3Details?.SoGhe}</td>
          </tr>
          <tr>
            <td>Thời gian tăng tốc</td>
            <td>{car1Details?.ThoiGianTangToc} giây</td>
            <td>{car2Details?.ThoiGianTangToc} giây</td>
            <td>{car3Details?.ThoiGianTangToc} giây</td>
          </tr>
          <tr>
            <td>Dung tích pin/Xăng</td>
            <td>{car1Details?.DungTichPin_Xang}</td>
            <td>{car2Details?.DungTichPin_Xang}</td>
            <td>{car3Details?.DungTichPin_Xang}</td>
          </tr>
          <tr>
            <td>Tầm di chuyển</td>
            <td>{car1Details?.TamDiChuyen} km</td>
            <td>{car2Details?.TamDiChuyen} km</td>
            <td>{car3Details?.TamDiChuyen} km</td>
          </tr>
          <tr>
            <td>Tiện nghi</td>
            <td>{car1Details?.TienNghi}</td>
            <td>{car2Details?.TienNghi}</td>
            <td>{car3Details?.TienNghi}</td>
          </tr>
          <tr>
            <td>Giá</td>
            <td>{car1Details?.Gia.toLocaleString()} VND</td>
            <td>{car2Details?.Gia.toLocaleString()} VND</td>
            <td>{car3Details?.Gia.toLocaleString()} VND</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ComparisonTable;
