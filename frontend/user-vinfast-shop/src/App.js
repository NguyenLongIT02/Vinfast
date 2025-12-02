import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Slider1 from "./components/Sliders/Slider1";
import Menu from "./components/Menus/Menu";
import Footer from "./components/Footers/Footer";
import "./index.css";
import Login from "./pages/Login";
import Slider2 from "./components/Sliders/Slider2";
import Compare from "./pages/Compare";
import CarSale from "./pages/CarSale";
import CarBought from "./pages/CarBought";
import PaymentProcess from "./pages/PaymentProcess";
import CostEstimate from "./pages/CostEstimate";
import HomepageBlog from "./components/Blogs/Homepage-blog";
import VF3Details from "./pages/VF3Details";
import VFE34Details from "./pages/VFE34Details";
import VF5Details from "./pages/VF5Details";
import VF6Details from "./pages/VF6Details";
import VF7Details from "./pages/VF7Details";
import VF8Details from "./pages/VF8Details";
import VF9Details from "./pages/VF9Details";
import LuxSA2Details from "./pages/LuxSA2Details";
import LuxA2Details from "./pages/LuxA2Details";
import FadilDetails from "./pages/FadilDetails";
import FAQPage from "./pages/FAQPage";
import "./auth/setUpFetch.js"

const PrivateRoute = ({ element: Component, ...rest }) => {
  const authToken = localStorage.getItem('authToken');
  return authToken ? <Component {...rest} /> : <Navigate to="/login" />;
};

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Menu />
            <div className="slider-container slider-1">
              <Slider1 />
            </div>
            <HomepageBlog />
            <div className="slider-container slider-2">
              <Slider2 />
            </div>
            {/* <HomepageBlog />  */}
            <Footer />
          </>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/car/VinFastVF3" element={<VF3Details />} />
      <Route path="/car/vfe34" element={<VFE34Details />} />
      <Route path="/car/VinFastVF5" element={<VF5Details />} />
      <Route path="/car/VinFastVF6" element={<VF6Details />} />
      <Route path="/car/VinFastVF7" element={<VF7Details />} />
      <Route path="/car/VinFastVF8" element={<VF8Details />} />
      <Route path="/car/VinFastVF9" element={<VF9Details />} />
      <Route path="/car/VinFastLuxSA2.0" element={<LuxSA2Details />} />
      <Route path="/car/VinFastLuxA2.0" element={<LuxA2Details />} />
      <Route path="/car/VinFastFadil" element={<FadilDetails />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/cars" element={<CarSale />} /> {/* Thêm đường dẫn /cars */}
      <Route path="/buy/:carId" element={<PrivateRoute element={CarBought} />} />
      {/* Cập nhật đường dẫn cho trang mua xe mới */}
      <Route path="/payment-process" element={<PaymentProcess />} />{" "}
      {/* Thêm đường dẫn cho PaymentProcess */}
      <Route path="/cost-estimate" element={<CostEstimate />} />
    </Routes>
  );
};

export default App;
