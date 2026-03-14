import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import arrowBack from "./left-arrow.png";
import bgImage from "./background.jpg";  // ← put your image file in the same folder

const Habara2055type = () => {
  const { token } = getAuthToken();
  const navigate = useNavigate();

  const [data, setData] = useState({
    total: 0,
    geded: 0,
    momtaleaa: 0,
    fargha: 0,
    warsha: 0,
  });

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/Habara2055type", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const habara = res.data.habaras[0];
      setData({
        total: habara.total,
        geded: habara.geded,
        momtaleaa: habara.momtaleaa,
        fargha: habara.fargha,
        warsha: habara.warsha,
      });
    } catch (error) {
      console.error("Failed to fetch data", error);
    }
  };

  const handleUpdate = async (endpoint) => {
    try {
      await axios.put(
        `http://localhost:3001/api/Habara2055type/${endpoint}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchData();
    } catch (error) {
      console.error("Failed to update", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const buttons = [
    {
      name: "جديد",
      label: "Geded",
      plusEndpoint: "gededPlus",
      minusEndpoint: "gededMinus",
    },
    {
      name: "ممتلئة",
      label: "Momtaleaa",
      plusEndpoint: "momtaleaaPlus",
      minusEndpoint: "momtaleaaMinus",
    },
    {
      name: "فارغة",
      label: "Fargha",
      plusEndpoint: "farghaPlus",
      minusEndpoint: "farghaMinus",
    },
    {
      name: "ورشة",
      label: "Warsha",
      plusEndpoint: "warshaPlus",
      minusEndpoint: "warshaMinus",
    },
  ];

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "'Cairo', sans-serif",
        direction: "rtl",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Back Button */}
      <button
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          cursor: "pointer",
          border: "none",
          backgroundColor: "rgb(232, 232, 238)",
          padding: "10px",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(134, 134, 151, 0.15)",
          opacity: 0.7,
        }}
        onClick={() => navigate("/elMakzan")}
        aria-label="رجوع"
      >
        <img
          src={arrowBack}
          alt=""
          style={{
            width: "24px",
            height: "24px",
          }}
        />
      </button>

      {/* إجمالي */}
      <div
        style={{
          maxWidth: "450px",
          margin: "0 auto 30px",
          textAlign: "center",
          backgroundColor: "rgba(240,242,245,0.8)",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#333", fontSize: "24px", margin: 0 }}>
          إجمالى حبارات 2055
        </h2>
        <p style={{ fontSize: "26px", color: "#1890ff", marginTop: "5px" }}>
          {data.total}
        </p>
      </div>

      {/* الكروت الصغيرة */}
      <div
        style={{
          maxWidth: "450px",
          margin: "0 auto",
          display: "grid",
          gap: "20px",
        }}
      >
        {buttons.map((item) => (
          <div
            key={item.label}
            style={{
              backgroundColor: "rgba(255,255,255,0.9)",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
              textAlign: "center",
            }}
          >
            <h3 style={{ marginBottom: "15px", color: "#555", fontSize: "22px" }}>
              {item.name}
            </h3>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "15px",
              }}
            >
              {/* زرار - */}
              <button
                onClick={() => handleUpdate(item.minusEndpoint)}
                style={{
                  fontSize: "20px",
                  padding: "6px 14px",
                  backgroundColor: "#ff7875",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(255, 120, 117, 0.4)",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#ff4d4f")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#ff7875")
                }
              >
                –
              </button>

              {/* الرقم */}
              <span
                style={{
                  fontSize: "22px",
                  width: "50px",
                  display: "inline-block",
                  color: "#333",
                }}
              >
                {data[item.label.toLowerCase()]}
              </span>

              {/* زرار + */}
              <button
                onClick={() => handleUpdate(item.plusEndpoint)}
                style={{
                  fontSize: "20px",
                  padding: "6px 14px",
                  backgroundColor: "#52c41a",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(82, 196, 26, 0.4)",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#389e0d")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#52c41a")
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Habara2055type;
