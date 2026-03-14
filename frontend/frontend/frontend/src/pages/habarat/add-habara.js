import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";

export const AddHabara = () => {
  const navigate = useNavigate();
  const { token } = getAuthToken();

  const [state, setState] = useState({
    loading: false,
    err: null,
  });

  const form = useRef({
    name: "",
  });

  const submit = (e) => {
    e.preventDefault();
    setState({ ...state, loading: true });

    axios
      .post(
        "http://localhost:3001/api/habara",
        {
          name: form.current.name.value,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        setState({ ...state, loading: false });
        navigate("/habarat");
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
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      overflow: "hidden",
      backgroundColor:"rgba(190, 188, 188, 0.1)"
    },

    card: {
      position: "relative",
      width: "100%",
      maxWidth: "400px",
      backgroundColor: "rgba(255, 255, 255, 0.5)",
      padding: "20px",
      borderRadius: "8px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      zIndex: 1,
    },
    header: {
      marginBottom: "20px",
      fontSize: "20px",
      fontWeight: "bold",
      textAlign: "center",
      color: "rgba(0, 0, 0, 0.5)",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      borderRadius: "4px",
      border: "1px solid #ccc",
      backgroundColor: "rgba(255, 255, 255, 0.5)",
      color: "rgba(0, 0, 0, 0.5)",
    },
    button: {
      width: "100%",
      padding: "10px",
      backgroundColor: "rgba(0, 123, 255, 0.7)",
      color: "rgba(255, 255, 255, 0.9)",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    },
  };

  return (
    <div>
      {state.err && error()}
      {state.loading ? (
        loadingSpinner()
      ) : (
        <div style={styles.container}>
          <div style={styles.blurOverlay}></div>
          <div style={styles.card}>
            <div style={styles.header}>إضافة حبارة جديدة</div>
            <form onSubmit={submit}>
              <select
                style={styles.input}
                ref={(val) => {
                  form.current.name = val;
                }}
                required
              >
                <option value="G3015">3015</option>
                <option value="G2055">2055</option>
                <option value="G3005">3005</option>
                <option value="G3320">3320</option>
                <option value="G5722">5722</option>
                <option value="G4318">4318</option>
                <option value="RED">RED</option>
                <option value="Blue">Blue</option>
                <option value="Yellow">Yellow</option>
                <option value="Black">Black</option>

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
