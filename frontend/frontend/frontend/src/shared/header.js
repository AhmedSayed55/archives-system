import { Link, useNavigate } from "react-router-dom";
import { getAuthToken, removeAuthToken } from "../services/auth";
import logo from "./Full Logo.png";

export const AppHeader = () => {
  const { token, user } = getAuthToken();
  const navigate = useNavigate();

  const handleLogout = () => {
    removeAuthToken();
    navigate("/login"); // Redirect to login page
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <Link 
          to="/HomePage" 
          className="navbar-brand fw-bold text-wrap text-decoration-none text-light d-flex align-items-center gap-2"
          style={{ fontSize: "1rem" }}
        >
          <img 
            src={logo} 
            alt="Logo" 
            style={{ width: "40px", height: "30px", objectFit: "contain" }} 
          />
          ارشيف فرع نظم المعلومات قوات الدفاع الشعبى و العسكرى
        </Link>
        <div className="d-flex align-items-center">
          {token && (
            <button
              className="btn btn-danger btn-sm"
              onClick={handleLogout}
            >
              تسجيل الخروج
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
