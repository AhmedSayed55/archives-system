import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";

const HabaraYellowtype = () => {
  const { token } = getAuthToken();

  const [data, setData] = useState({
    total: 0,
    geded: 0,
    momtaleaa: 0,
    fargha: 0,
    warsha: 0,
  });

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/HabaraYellowtype", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
      await axios.put(`http://localhost:3001/api/HabaraYellowtype/${endpoint}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchData();
    } catch (error) {
      console.error("Failed to update", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const buttons = [
    { name: "جديد", label: "Geded", plusEndpoint: "gededPlus", minusEndpoint: "gededMinus" },
    { name: "ممتلئة", label: "Momtaleaa", plusEndpoint: "momtaleaaPlus", minusEndpoint: "momtaleaaMinus" },
    { name: "فارغة", label: "Fargha", plusEndpoint: "farghaPlus", minusEndpoint: "farghaMinus" },
    { name: "ورشة", label: "Warsha", plusEndpoint: "warshaPlus", minusEndpoint: "warshaMinus" },
  ];

  return (
    <div style={{ maxWidth: "450px", margin: "0 auto", padding: "20px", fontFamily: "'Cairo', sans-serif", direction: "rtl" }}>
      {/* إجمالي */}
      <div style={{ marginBottom: "30px", textAlign: "center", backgroundColor: "#f0f2f5", padding: "15px", borderRadius: "10px", boxShadow: "0 3px 8px rgba(0,0,0,0.08)" }}>
        <h2 style={{ color: "#333", fontSize: "24px", margin: 0 }}>إجمالى حبارات الصفراء</h2>
        <p style={{ fontSize: "26px", color: "#1890ff", marginTop: "5px" }}>{data.total}</p>
      </div>

      {/* الكروت الصغيرة */}
      <div style={{ display: "grid", gap: "20px" }}>
        {buttons.map((item) => (
          <div key={item.label} style={{ backgroundColor: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 3px 8px rgba(0,0,0,0.05)", textAlign: "center", transition: "0.3s" }}>
            <h3 style={{ marginBottom: "15px", color: "#555", fontSize: "22px" }}>{item.name}</h3>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "15px" }}>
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
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#ff4d4f")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ff7875")}
              >
                -
              </button>

              {/* الرقم */}
              <span style={{ fontSize: "22px", width: "50px", display: "inline-block", color: "#333" }}>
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
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#389e0d")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#52c41a")}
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

export default HabaraYellowtype;
