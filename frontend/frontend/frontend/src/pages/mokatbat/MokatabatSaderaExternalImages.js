import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { getAuthToken } from "../../services/auth";
import arrowBack from "./left-arrow.png";
import image6 from "./general.jpg";


export const MokatabatSaderaExternalImages = () => {
    const { token } = getAuthToken();
    const { id } = useParams();
    const navigate = useNavigate();

    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    useEffect(() => {
        axios
            .get(`http://localhost:3001/api/MokatabatSaderaExternal/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                setImages(res.data.images || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id, token]);

    const handleImageError = (e) => {
        e.target.src = "https://via.placeholder.com/300x200?text=صورة+غير+متاحة";
    };

    return (
        <div className="container py-5" dir="rtl">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                style={{
                      position: "absolute",
                    top: "60px",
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
                title="رجوع"
            >
                <img src={arrowBack} alt="رجوع" style={{ width: "24px", height: "24px" }} />
            </button>

            {/* Title */}
            <h2
                className="text-center mb-4"
                style={{
                    fontWeight: "bold",
                    borderBottom: "3px solid #007bff",
                    display: "inline-block",
                    paddingBottom: "8px",
                }}
            >
                صور المكاتبة
            </h2>

            {/* Loading */}
            {loading ? (
                <div className="text-center mt-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">جارٍ التحميل...</span>
                    </div>
                    <div className="mt-2">جارٍ التحميل...</div>
                </div>
            ) : images.length === 0 ? (
                <div className="alert alert-warning text-center mt-5">
                    لا توجد صور متاحة لهذا السجل.
                </div>
            ) : (
                <div className="row g-4 mt-3">
                    {images.map((imgUrl, idx) => (
                        <div className="col-xl-3 col-lg-4 col-md-6 col-12" key={idx}>
                            <div
                                className="card h-100 border-0"
                                style={{
                                    boxShadow:
                                        hoveredIndex === idx
                                            ? "0 8px 20px rgba(0, 0, 0, 0.2)"
                                            : "0 2px 8px rgba(0, 0, 0, 0.1)",
                                    transform: hoveredIndex === idx ? "scale(1.02)" : "scale(1)",
                                    transition: "all 0.3s ease-in-out",
                                    cursor: "pointer",
                                }}
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <a href={imgUrl} target="_blank" rel="noopener noreferrer">
                                    <img
                                        src={imgUrl}
                                        onError={handleImageError}
                                        alt={`صورة ${idx + 1}`}
                                        className="card-img-top"
                                        style={{
                                            height: "320px",
                                            objectFit: "cover",
                                            borderTopLeftRadius: "0.5rem",
                                            borderTopRightRadius: "0.5rem",
                                        }}
                                    />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
