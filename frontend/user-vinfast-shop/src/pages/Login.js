import React, { useState } from "react";
import * as Components from "./Login-components"; // Import các thành phần từ Login-components.js
import "../styles/Login.css"; // Import CSS

const Login = () => {
  const [signIn, setSignIn] = useState(true);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const getPlatform = () => {
    const userAgent = navigator.userAgent;
    if (/android/i.test(userAgent)) {
      return "ANDROID";
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      return "IOS";
    } else {
      return "WEB";
    }
  };

  // Hàm xử lý đăng ký
  const handleSignUp = async (e) => {
    e.preventDefault();
    console.log("Registering with:", registerUsername, email, registerPassword); // Thêm dòng này để kiểm tra giá trị

    if (registerUsername === "" || registerPassword === "" || email === "") {
      setErrorMessage("Tên đăng nhập, email và mật khẩu không thể để trống");
      return;
    }
    if (!validateEmail(email)) {
      setErrorMessage("Email không hợp lệ");
      return;
    }
    if (registerPassword.length < 6 || registerPassword.length > 20) {
      setErrorMessage("Mật khẩu phải có từ 6 đến 20 ký tự");
      return;
    }
    setErrorMessage("");
    try {
      const response = await fetch("http://localhost:8081/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: registerUsername,
          email,
          password: registerPassword,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Đăng ký thất bại");
      }

      window.alert("Đăng ký thành công");
      setSignIn(true);
    } catch (error) {
      console.error("Đăng ký thất bại:", error);
      setErrorMessage(error.message || "Có lỗi xảy ra khi đăng ký");
    }
  };

  // Hàm xử lý đăng nhập
  const handleSignIn = async (e) => {
    e.preventDefault();
    console.log("Logging in with:", loginUsername, loginPassword); // Thêm dòng này để kiểm tra giá trị

    if (loginUsername === "" || loginPassword === "") {
      setErrorMessage("Tên đăng nhập và mật khẩu không thể để trống");
      return;
    }
    try {
      const platform = getPlatform();
      const response = await fetch("http://localhost:8081/auth/access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
          platform,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Đăng nhập thất bại");
      }

      alert("Đăng nhập thành công");
      const data = await response.json();
      localStorage.setItem("authToken", JSON.stringify(data));
      window.location.href = "/";
    } catch (error) {
      console.error("Đăng nhập thất bại:", error);
      setErrorMessage("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  };

  return (
    <div className="login-container">
      <Components.Container>
        {/* Đăng ký */}
        <Components.SignUpContainer signinIn={signIn}>
          <Components.Form onSubmit={handleSignUp}>
            <Components.Title>Tạo Tài Khoản</Components.Title>
            <Components.Input
              type="text"
              name="username"
              placeholder="Tên Đăng Nhập"
              value={registerUsername}
              onChange={(e) => setRegisterUsername(e.target.value)}
              required
            />
            <Components.Input
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Components.Input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              required
            />
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <Components.Button type="submit">Đăng Ký</Components.Button>
          </Components.Form>
        </Components.SignUpContainer>

        {/* Đăng nhập */}
        <Components.SignInContainer signinIn={signIn}>
          <Components.Form onSubmit={handleSignIn}>
            <Components.Title>Đăng Nhập</Components.Title>
            <Components.Input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              required
            />
            <Components.Input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <Components.Button type="submit">Đăng Nhập</Components.Button>
          </Components.Form>
        </Components.SignInContainer>

        {/* Overlay chuyển đổi giữa đăng ký và đăng nhập */}
        <Components.OverlayContainer signinIn={signIn}>
          <Components.Overlay signinIn={signIn}>
            <Components.LeftOverlayPanel signinIn={signIn}>
              <Components.Title>Welcome Back!</Components.Title>
              <Components.Paragraph>
                Để giữ liên lạc với chúng tôi, vui lòng đăng nhập với thông tin
                cá nhân của bạn
              </Components.Paragraph>
              <Components.GhostButton onClick={() => setSignIn(true)}>
                Đăng Nhập
              </Components.GhostButton>
            </Components.LeftOverlayPanel>

            <Components.RightOverlayPanel signinIn={signIn}>
              <Components.Title>Chào Bạn!</Components.Title>
              <Components.Paragraph>
                Nhập thông tin cá nhân của bạn và bắt đầu hành trình với chúng
                tôi
              </Components.Paragraph>
              <Components.GhostButton onClick={() => setSignIn(false)}>
                Đăng Ký
              </Components.GhostButton>
            </Components.RightOverlayPanel>
          </Components.Overlay>
        </Components.OverlayContainer>
      </Components.Container>
    </div>
  );
};

export default Login;
