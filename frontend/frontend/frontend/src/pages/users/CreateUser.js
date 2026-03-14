import { useNavigate } from "react-router-dom";

import { useRef, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import arrowBack from "./left-arrow.png";

export const CreateUser = () => {
  const navigate = useNavigate();
  const { token } = getAuthToken();

  const [state, setState] = useState({
    loading: false,
    err: null,
  });

  const form = useRef({
    userName: "",
    password: "",
    role: "",
  });

  const submit = (e) => {
    e.preventDefault();
    setState({ ...state, loading: true });
  
    const payload = {
      userName: form.current.userName.value,
      password: form.current.password.value,
      role: form.current.role.value,
    };
  
    axios
      .post("http://localhost:3001/api/users", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setState({ ...state, loading: false });
        navigate("/users");
      })
      .catch((errors) => {
        const message = errors.response?.data?.message;
        setState({
          ...state,
          loading: false,
          err: typeof message === "string" ? [{ msg: message }] : message,
        });
      });
  };
  


  const loadingSpinner = () => (
    <div style={styles.container}>
      <div style={styles.blurOverlay}></div>
      <div>
        <div className="spinner-border" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    </div>
  );

  const error = () => (
    <div style={{ marginBottom: "16px" }}>
      {state.err &&
        state.err.map((err, index) => (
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
  const styles = {
    container: {
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to bottom right, #f5f7fa, #c3cfe2)",
      padding: "20px",
      
    },
    card: {
      width: "100%",
      maxWidth: "600px",
      backgroundColor: "#ffffffdd",
      padding: "30px",
      borderRadius: "16px",
      boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
      backdropFilter: "blur(10px)",
    },
    header: {
      marginBottom: "25px",
      fontSize: "24px",
      fontWeight: "bold",
      textAlign: "center",
      color: "#2c3e50",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      backgroundColor: "#f9f9f9",
      direction: "rtl",
    },
    select: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      backgroundColor: "#f9f9f9",
      direction: "rtl",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
      transition: "background-color 0.3s ease",
    },
  };
  return (
    <div>
      {state.err && error()}
      {state.loading ? (
        loadingSpinner()
      ) : (
        <div style={styles.container}>
                      <button
                onClick={() => navigate("/users")}
                style={{
                    position: "absolute",
                    top: "20px",
                    left: "20px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "rgba(120, 120, 138, 0.15)",
                    padding: "10px",
                    borderRadius: "50%",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000,
                }}
            >
                <img
                    src={arrowBack}
                    alt="رجوع"
                    style={{ width: "24px", height: "24px" }}
                />
            </button>
          <div style={styles.blurOverlay}></div>
          <div style={styles.card}>
            <div style={styles.header}>إضافة مستخدم جديد</div>
            <form onSubmit={submit}>
              <input
                dir="rtl"
                style={styles.input}
                ref={(val) => {
                  form.current.userName = val;
                }}
                placeholder="اسم المستخدم"
                type="text"
                required
              >
              </input>
              <input
                dir="rtl"
                style={styles.input}
                ref={(val) => {
                  form.current.password = val;
                }}
                placeholder="كلمة المرور"
                type="text"
                required
              >
              </input>
              <select
                defaultValue=""
                style={styles.input}
                ref={(val) => { form.current.role = val; }}
                required
              >
                <option value="" disabled hidden>
                  الصلاحية 
                </option>
                <option value="Admin">Admin</option>
                <option value="Member">Member</option>
              </select>
              <button style={styles.button} type="submit">
                إضافة
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
