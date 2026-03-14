import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
import jwt from "jwt-decode";
import { setAuthToken } from "../../services/auth";
import image1 from "./image1.jpg";

export const Login = () => {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    loading: false,
    err: null,
  });

  const form = useRef({
    userName: "",
    password: "",
  });

  const submit = (e) => {
    e.preventDefault();
    setLogin({ ...login, loading: true });
    axios
      .post("http://localhost:3001/api/auth/login", {
        userName: form.current.userName.value,
        password: form.current.password.value,
      })
      .then((data) => {
        setLogin({ ...login, loading: false });
        const user = jwt(data.data.token);
        console.log(data);

        setAuthToken(data.data.token);
        navigate("/HomePage");
      })
      .catch((errors) => {
        if (typeof errors.response.data.message === "string") {
          setLogin({
            ...login,
            loading: false,
            err: [{ msg: errors.response.data.message }],
          });
        } else {
          setLogin({
            ...login,
            loading: false,
            err: errors.response.data.message,
          });
        }
      });
  };

  const loadingSpinner = () => {
    return (
      <div style={styles.container}>
        <div style={styles.blurOverlay}></div>
        <div>
          <div className="spinner-border" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      </div>
    );
  };

  const error = () => {
    return (
      <div style={{ marginBottom: "16px" }}>
        {login.err.map((err, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#f8d7da",
              color: "#721c24",
              padding: "10px",
              borderRadius: "4px",
              marginBottom: "5px",
            }}
          >
            {err.msg}
          </div>
        ))}
      </div>
    );
  };

  const styles = {
    container: {
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      padding: "20px",
    },
    card: {
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "16px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
      padding: "40px",
      width: "100%",
      maxWidth: "440px",
      transform: "translateY(0)",
      transition: "transform 0.3s ease",
    },
    header: {
      fontSize: "2rem",
      fontWeight: "600",
      color: "#2d3436",
      textAlign: "center",
      marginBottom: "2rem",
    },
    input: {
      width: "100%",
      padding: "14px 20px",
      marginBottom: "20px",
      borderRadius: "8px",
      border: "1px solid #e0e0e0",
      fontSize: "16px",
      transition: "all 0.3s ease",
      backgroundColor: "#fff",
      "&:focus": {
        borderColor: "#007bff",
        boxShadow: "0 0 0 3px rgba(0, 123, 255, 0.1)",
      },
    },
    button: {
      width: "100%",
      padding: "14px 20px",
      background: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "&:hover": {
        background: "#0056b3",
        transform: "translateY(-1px)",
      },
      "&:disabled": {
        background: "#b0c4de",
        cursor: "not-allowed",
      },
    },
    error: {
      background: "#fee",
      color: "#dc3545",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "20px",
      border: "1px solid #f5c6cb",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    spinner: {
      width: "3rem",
      height: "3rem",
      borderWidth: "0.2em",
    },
  };

  return (
    <div>
      {login.err !== null && error()}
      {login.loading === true ? (
        loadingSpinner()
      ) : (
        <div style={styles.container}>
          <div style={styles.blurOverlay}></div>
          <div style={styles.card}>
            <div style={styles.header}>تسجيل الدخول</div>
            <form onSubmit={submit}>
              <input
                style={styles.input}
                type="text"
                placeholder="اسم المستخدم"
                ref={(val) => {
                  form.current.userName = val;
                }}
              />
              <input
                style={styles.input}
                type="password"
                placeholder="كلمة المرور"
                ref={(val) => {
                  form.current.password = val;
                }}
              />
              <button style={styles.button} type="submit">
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
