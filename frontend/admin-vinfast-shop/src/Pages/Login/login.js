import React, { useState } from "react";
import "../Login/AdminLogin.css";

const AdminLogin = () => {
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const getPlatform = () => {
    const userAgent = navigator.userAgent;
    if (/android/i.test(userAgent)) return "ANDROID";
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) return "IOS";
    return "WEB";
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (loginUsername === "" || loginPassword === "") {
      setErrorMessage("Tên đăng nhập và mật khẩu không thể để trống");
      return;
    }
    try {
      const platform = getPlatform();
      const response = await fetch("http://localhost:8081/auth/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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

      const data = await response.json();
      localStorage.setItem("authToken", JSON.stringify(data));
      alert("Đăng nhập thành công");
      window.location.href = "/";
    } catch (error) {
      setErrorMessage("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  };

  return (
    <div className="admin-login-container">
      <div className="login-box">
        <div className="login-header">
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADhCAMAAADmr0l2AAAAilBMVEX///88PDw5OTkxMTEtLS0dHR02NjYoKCggICAkJCQwMDArKys0NDQsLCwiIiKLi4vr6+vy8vLU1NScnJyqqqq6urpUVFT5+fmUlJSzs7Pt7e3MzMwAAADa2trExMRLS0tCQkLi4uKioqJjY2N0dHRpaWmBgYFNTU1wcHBkZGSEhIRbW1sPDw8YGBjZzsB+AAAVS0lEQVR4nO1daXuqOhA2ICCCuO91rfa0Vf//37vZJplIUEFQex/fD+fYVpHJO5ktk1Cr2TDeRat+1/qnl0S3v4q+8nyg7yy30Ue/qvspG5OP1mDpb3N84vfAP7buVHVLZWKz/pjQ/w7tHJ/ZHuf034V/HFZ0UyVieowX9L/5cZDjQ72wxWfg7mO3qOa2ysLi++Ob/d9tNjZ5Puf7a/7/MDye9tNx+TdWBsbT/emYCCVbxatcnx0045F89R0cj1+5RucxWOyOx+B7IAb/ELfyzaauR9y9utQk+Ni/mL3Z7D+Cvpo+e5cEOS+w80mEzNI04JbqZTD5CKb6p0FA4jw2lGEeEOL1xOsZY//r+DpOo7M+Mrc+lBNncyIkzG0M1w5x1uJl94Ndbnny5qXd4l1Yeqcl/a/9IWOtkU+cf7mvMmgSUpfBwS7c0X8Xyekl3OL0lDC62t5O/DykylafXvyIDeMGIaQhxmjjRb81LuELcLgU8m1DT2pond5oWOBCXzEh8Q5ehyxO6HmNp8/DjcdNw9KLZXQ9oaqW28QwLEJGoZi73URYnKFHyrrRonA8Nk86DZII7ep49DaTQn565BDiH8TrftOpM5faTr5LutGC2CfcXa2dpsx1qD9Td5kTw4iOTbDkr8cB8T/Zi0MjT0xbOrYNLsuXSyLxiwUzFdGy2NWYgOAqBnUSMNG60emJ4ffi1GR6tExIS44zUzPiFrxc32WjIw1w7BCPWZj5ySnhTothHJ+YJegGxJE3saQugjSLZuYzNn9JXfwwjaQ3bYdPm4b7kE/AT58E0iOvGYFe4eLKt8/GR3p74pAWf7lq5PeqpWCQ8BGeBmriTNks8neFr9hjCkASkZEwbeC+dfMkbyi/txsq08fmDXXyveLX5BrgSi+6otEpTxIHYb7ksiSsQ645VEEdyFVZEOPcczNTdgXizfgPczp0ETdeh6BI5HAnfgPup1jkmUjOuILlzHTPwC8BQdGB8tlgws7CxycWSy9gtoQpqPDILPpgdxfdddmJyykUc66XwMWnYf3BdZpxEHKmmN2T8eM4Yffm3peI80hP2ak9vbow0D/1/aWPlY9P8YVLRqB0U20XzZ/C4J6CyJLchokbMe66YfBQXzEIAq4yrqP0qSvG/l6nLDyFL/lika2YkcPAe6Cv2HhCQRlpYBF+Y3KnjxDgngLUnmtsg1/zx81fJSiMlSjxLTwdt4jJc5ePEBCeAgwXGzYRRnTD+sPqbO06t6DMEyuj8sUJbJUwUbiOgip0WXYiSjXTwLtbPW5DTyrogAVmoTDf3Bzc6yMEhKeA4IEVCIQzrH3GfgmXvwFxzBW0m6DMYeeX4CMERE5BQuHax4GyOd3QLR7m5sDOFQrKDXpL/E4SeK+PkF/ABwsqj1texOLB7jRICqbSeTAMheudMwIhz9372D/fiV7IRwsieOaKHKGcBz+ofJ27G/o//AXR3ysKFUXK2Xb8c7BF5jlYkyv/rAHWtTocfFE+6zPNgTz301Cqu8GrT5pCkUVzNz+IgoprUPQbuCfglgDy3F4iTGhphXbuCtXleR1E6s3Irzag2XiyJPjjq6nPWOU31Czta0ReohSEV7LEl3W80vTEipUjDCULspWrkkahmaet4jJEXEtnufwCpiGyrrWNqgxoJnWRYdccNqaQ5x64TYCFk1Ig4iJVQuT6Uhcu95/jVVYo7Xm+II1bGIj454LAOFfnzxVsxKyGaqRwsyKe2XhOZesVjiNm+Ix7BVhNGkkCS+0bkNMaKOSMylSs33LLHEuELzcS04zHMMCYJLBkB7UUITc4WhG+JSJ6WzmNSgKaZSKtCo9hVFgmvDIJSq4KEXFZSE94BC79BlXYqIIKDY16pVKK4qW0ZfPA8FmlYSB9oVznGHM9kSauX/crqND8+C1hxgYtotMkILDAmvUVCM0ndRm58JibiEIJHeLyKzTTQMaGYiyhXUDOldxtMdch0kIdPvCqufvLXy88aVLLQ6cBCsoNGmgOT+pJSYng2Td6JoXDAJnuSVM6rNIw8qWf5XUYZb6BwHISQROigKiW08RYQvS0dqLyAqca8z1gRficUyZFElhSImiidzYLhT+S8SkdZ69Ex7tRl5tyymQ5QRGYVBI8yQgCqgYyKZOETpplGu61IyPcsSjLHtTvhS0v1nRwDctIUiiVUQRssLi2dpqlLTm11Wh9cdMmq7LahFZUKfElhVCrEyG41CWmpCWVEef0Ugu4KEHleSCwquB30JSeQlLIi6RKf+iwF+12MDFugoJKrw45NRBYr6qKMJZmRnlZXiRVeTBx4lKM2y5WS/ABngRAYAVOHtB2TQprEXYcVJ/CEqokwxAUdCyL6jJIG0oCK3DyAHD2agx5MV0NcbtJ7i8jdkNZsoM5DjZNEVi8a+Q6dv4ZheJLwQXSdOruLO3gg4IKC+PE8g9AYKmZ/DkWahZKtRHzHuIZekv3lhEHASiotDAwwxWB5Wby5wBnr7qnRsZdUCW9r4xIfStYUF5g1guAsjhbdiZ/DrDUaubLIjoEqGvnvjLiygEFBQsDiTsBE1pxfwc5p1CuY0k7s9AMFMGkruazsDCKLyCw9Ez+HDKz1xRKywr3xW6xcCTc86AYKS2MjuBhYMsr12cBdFRR2DYWSJmSFV4X9R015URepCwmEFhiuT4LkNkrCuVkATtDzUTRMuLOVYwJB6uL12pmlJp1WtH1zikURSHSkgJvW6TYuugyIZA1y6BQfYUisPGABitZxtcUyuFVISP1HEUCmm5AVN1jFxu2WRHoPqIJcNM4p1D6DlAvanaKOCuaP0Mfak98BRRiNIFVlGLS+PHPKRTeXtkZGo3kD2jYh0AgEbRojwAEVlKKSQOKM5pC6e3VDVIy8lZoqG2Sa6rKwigfr2fggxr+ZXEZUSiDcIhQWVt8zh6rlZ64XbGUpXd7KAIrbwiQ0E4JKJS9NLIOzHO6fBUaGsTC+jRYGKUD6uuqjtI0HKAwAQpFbq+DGHqTeZqC59R5wvySHQY6KwICS2i8uxUqXtPJtRhlHWnHDrm9KXhcJzr8WZ8tUCsCq4/SNCBe0xSK5EZbdhpWxjcvOe1jXZETqzpoNwuoS/EIsABk2wWmUA58oJS2Tm5dcpoGOgURq9V6sUUTWFktzYZuI0VhqjVg5dyY/NLAQKv2XtpjpY5qvldXS7OhDfGaplBU8rWvYvd9k1mgI6G20shh0gJPgUD3sWejqPqaplB2OGqhqObd4itYLU7psuQr6Z39otyumFsA9TVEITTTqLlCbcf19oRlg8Sqc74vLIxeEVcExr/2j1eGRZKiUEYgJISxHjev5xUs6InhCqAXeu4qAh/Z4y/wmaZQWnhdwKe+4trK78FHazbymjopUgQ+KMzGmEPIjWaHXH5KVAwzaZHWxRoUe4OyHkt5SeVq0Ax8wr5aFXJrCoepHpaRfzFkoyEa2kHtyl4cNYk1gY8KszFUiRRRKOvCajmBTbEL09D8q1zaQcPjq7TlQRsYTKzTFMrEEGXe1Ej6maXgfzSJV/xKN6PTwNq0Jb/AKbmF40ao70cUSu+hcle2a4U0M6psX01cJZbsI21UBFa1ZH0NrqJQmb0Z0KBviU7DwFrs2wbYxk6hA0aVAjSB60pu/zpU1oSW7GRiiEJ/NtE8CwVLD0/AcXpxLIbxe2SeZEKZGVTOg3V8rXvUVFrWvFhxDnUtQDFSRQmIwEfmSSZU1oQoTKtarR/R9Ocs+x1T/UaaKwuFyP5qAh+aJ5kYq6wJHegiu62w5aNB6bkppQbURZs3oUFEHyOh9b+MHWZFAV0JmEJZUzHSXXr/rrEX9ds1TIcM8rC5VBbsAcsR2VALFTjah649HXHVOmwLPorZJjRECXWVGmwvimo0geGD93ub+IXEF/l2yAlw1wwNu0miKJ0mhoFRgTuat2p2V9g0cgs6NgphhS1BUeiUGU35MzerSIEhyEYuwuaBngOV+OKFEVhuxj1l/QByAhbPBYiXMQiTaFmUfIWOoyoTG21I9fhDFtDE6vUbiQ1/rBUlwvn5lyQcuQhE4EPWky5hrynUSfcKmpKwf/+iEiaDAZ1/xnm84AKRiwAVqLjr5zbo2gUyKuAqzLLaL9XSJrUegXHXkNSi8HWrA4inn+Omdv2YfAGvZk9J3+N7K40C4K9UUHx0mAoBn1CpSEMtF+LbUdbVbJKd16OoZWT4y0Z6dHQEWG3b1q2A9i7jJmVWkQpCp2Y5vwtkIS8z1iP24CNPMjDXGoXCMbCDl5dglH6jsEcTWE1zfX6sFIVIpSCruLhcP4GUSBea5Dk4fLyeUWqyQZefsE4psbNbu+YwU3HgrTqNnlRqskGVn7BSgX9L54KAmRoYXWhCC1cV7Y4oArWGZxh7FcVlHR75T70BEa/WrbDUT4eqQGO10rlU3RpQ7nQyqd35TH2o2v3rOaEriDiR76uIMrGs9W6VguKQVTWKPa1WaEesKUSKRbSHTBmauaYq1r/V6dcDeypuwbRuu7G5svgkOMsKdBaCg1CUfb0WgSgDR8vrtdq3UjiHGKa0W1fkYguz0QSuH3Tjt0JncDjN7aqoyyyrjbXykgRx+6MJfIkjvTGUgLpXpobiGRqzaWcxXvn63SjQ6SmVfjkCcQ6n+1hrOJkiLkiI5TMWjnTY/rxqfTY0V/jMXW0WKYcrXnTpEC2fkfPrkK+64zHuAKIQVY9q20hL47Pzoqehnn9o/bqGvUr0pEN2L2KMphuuKY2QPCRy4hb60YhWBjpaeN5B0Jeg8zhD8bCSnuOE3ocGqIwD/SrAGPkEHF4PAptsnE+87PCrQtMnrpddBqLQiEOQJTVg9NBoH/+qBBoUGiR0MygMcfimRwHHpi8GnYybx7MvE6t82NcN9SA8ccHzGsZIEKPm/uWm5TNPflTLgaSkzerVAFFolvzWzrl8pi+foDjodQk0KcSLZzg7AoZxTRe7klcm0KDQpGh4Ng1Dw1J+ajv70gSaFNaNxfXfOpbPbH5ahugvj73h3EAUnnUhj5A3POsi9fUMfXECTQrNQ77HWgzd48uBLMzLE2hSaNiZWkelEeZThLCFeXkCTQrP8vIFtGSbJXlkYf4AgSaFpp2p9RrsnN4z+bCF+QMEGhEpOT9ubePX6+7ZoqYuqb52EKOBkor0Ema/f7YS00bvbv0FAmu4OmNWdW1AWdLr5oHnGCCffi33wQWNVyyl2eGiu768fQnVTV+xFpqFKaqkXdyP3cUG6dVWIy4BZ0eX1vn02sXT9g4UA/ZtRnHexBynGMnLrMjfAqPOlHn2KAqyX6Un5lYscDE0qx3kFxcyyjzc8hHYodmVsRbWw4PgPnoD5L3oGjWK0Na2S3CdJnhqZ3YR9HEGj/YyKeAY7c8EaRiOQVBKSQ0F/UM+XsNwFcZCNQe2oGeZ8V8BTmRT3U47bEHvfoDZczAz1s3MU5xNeh+9R74sGHbG6AWaGfJlhzqvDqNgj0tp/7D2vlhPUx4Y8QwKaL6wh7jjqMDnwwjGSF1GK1tjvbD53M1Jd8JwhiTgi4ZTI8h5yY6R29EzOxDY42235kLTX1ZQBiMgo/q4Xhum9a7TSF8DK3Pp0zn78ZXaeothc6FNhpDnPFW7XEzDbPnKOHj8+dhZOhDkjHz+5rlSsMpqBPr7E1BgZm8EcqI/GmOnsbAamr/uATGGFgltB3j8XQxSfTKNV+24K4jtWZ9M48/mgFkYGFrq/e/kY/NQt5H8v+YfYOPAYTrkj5Xpb0bbcx3H9Z59ekOF6LTXq8n/IL5+44033njjjTfeeOONN95444033njjjTfeeOMZGHc38z6praNWqxXojtRJGPvESfVYdz4aDS+2de1Mjo1G4wjl+PkH+8nSXNBjf1D4sK++iPecVhfWLmaDvZOE693U0sW+PeLvSMIgcok8yEefq89+dtKnEbKzzu2rQn3WRKFaIuds25Lt7OiesVAfWQWcw/OuM/fZjXdekzVDO34rSY/2wGyr4qht+MqkPoOH71BN9xhzAUnTsqzHBSRBrwQB1cGNQcY2n66LtmO0UixYBFzB03dC9WhE33qH1wQECu8SUDXUZJ3/bjTSpo+vTAuYbOG36tlpvEu3nlpAvyYgPI3gmoC+y2FdAVVPu8/aZiCP7XKiMGAn66WeY7A9hhTwLAH6ssHeIU7JhEuKHStJapZfFZDUv28Q0N/3OSa2FpK+bokKrWZGPDrAGc07m+GomX6+YXfT6XRmX1zCYNHZyIU60f4vLzls2QfwuoDE/de9KqDtAgqoMdH+PnGnchfQzstolBIzGe0m4jIB33wKWp5hcYOAxI8W9wjYkeZOsJQpIIx+J6uRLyWgeLCJ6NwcZ2joTQIS57TsFReQH+Hpf4sTOK1PYRBnEARXOqRSAspDPZMOfImtz/+agHK7f/BrN8IgYNzuzRlsU4zz05wOeUtw3cZP5yQmaP/iIwzSAi4jdfN817dNjCsCuoO1fGYWuSggiQOGk+U5LkJ5ws2Ma6p9t89AtBO53s+FPpS0gGJnP9NRcTKR7RkPVwSkAz7STuiqH7RdR5g3ArYmsd789iQfIBb4mb20FgGF+W10ZNhlOzX6uoC1r+BmAdN+FkUYQucj+4a0HpFN7U5wyOjGtAioDIBj9/K3CVjrhzcK6Bwtc5B/mD3uWs7WrD2vg0CK6NftU9EioNjM54w2/Es8227TWwTkz3W5ImCTxhdJ3TKDxCMBuGLKd2YISPW0JWaDb9/0ZBNQ2N+Ya4l9et8kILRnX3ITMxprZN6Wv+suFps9n2cWb6CfNiqMjf3x5jYBBXXCBNrj4NsElFt5sgW0Wn8OkSasEmpjhR2xPFl4dADlElGpPSa3CYijJPsjmW8UUHicCwJmtcEu8OYDEcykFfDTVQeW8BzI/sgbq4A60ciY3DcKKCgsIGAf7z34Fo4i1dT26ZBgxRVs5uZkUG9Hzcg1bxWQX72AgFiFptOm/b0s1nGiYN/eCb7tB9BYBVSHT2SdynOrgNxd5xdQBNqkTm3s6ae2kKlV6qvkk6RjebP2YMAuIBxWn5VL3yoglyO/gOLrgyHN59iNCXEbKX+1xgdIkNAeudsFHEsdtSQSuQTcFBOQnwGvH2v0mWHPxz+BVuUwY2OQXUCZUjSzTq3pJA6F7dyzfp3+QZ10sAnpT65VQHaBjAO0xyf2R/1M3i27puNaJBiSwPXp3+Io8yzutssvdi7g3F9TfGWdmTFbjyhWlosORp+fnyMY7A173z+Lni/EBex+cD46UGh5eqsRf7ftvb3t7vPw2c5OJyb/2GfXUsD/AIT6JHF0cU3wAAAAAElFTkSuQmCC"
            alt="logo"
          />
          <h2>Manager Login</h2>
          <p>Chào mừng bạn quay lại 👋</p>
        </div>
        <form onSubmit={handleSignIn}>
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={loginUsername}
            onChange={(e) => setLoginUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required
          />
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <button type="submit">Đăng Nhập</button>
        </form>
        <p className="footer-text">
          © {new Date().getFullYear()} Vinfast Admin. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
