import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import arrowBack from "./left-arrow.png";

export const MorfakGeneral = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();

    const [morfakGeneral, setMorfakGeneral] = useState({
        loading: true,
        result: null,
        err: null,
    });

    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        fetchMorfakGeneral();
    }, [token]);

    const fetchMorfakGeneral = () => {
        setMorfakGeneral({ loading: true, result: null, err: null });
        axios
            .get("http://localhost:3001/api/hesabElsanfMorfakGeneral", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((response) => {
                setMorfakGeneral({
                    loading: false,
                    result: response.data.file || null,
                    err: null,
                });
            })
            .catch((error) => {
                setMorfakGeneral({
                    loading: false,
                    result: null,
                    err: [{ msg: error.response?.data?.message || "لا يوجد مرفق" }],
                });
            });
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleFileUpload = () => {
        if (!selectedFile) return;

        const formData = new FormData();
        formData.append("url", selectedFile);

        axios
            .post("http://localhost:3001/api/hesabElsanfMorfakGeneral", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                fetchMorfakGeneral();
                setSelectedFile(null);
            })
            .catch((error) => {
                alert("فشل في رفع الملف");
                console.error(error);
            });
    };

    const loadingSpinner = () => (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    const error = () => (
        <div className="container text-end">
            {morfakGeneral.err.map((err, index) => (
                <div key={index} className="alert alert-danger">
                    {err.msg}
                </div>
            ))}
        </div>
    );

    const renderFiles = () => (
        <div className="container mt-4" dir="rtl">
               <button
                onClick={() => navigate("/hesabElSanf")}
                style={{
                    position: "absolute",
                    top: "70px",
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
             <h2 style={{
                textAlign: "center",
                marginBottom: "20px",
                fontWeight: "bold",
                padding:"3px",
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "transparent",
                background: "linear-gradient(45deg, #2d3436 0%, #007bff 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                letterSpacing: "-0.5px",
            }}>
                المرفق العام حساب الصنف 
            </h2>
            {/* Upload Section */}
            <div className="mb-4" style={{ maxWidth: "350px", margin: "0 auto" }}>
                <label className="form-label fw-bold">رفع ملف مرفق عام:</label>
                <input
                    type="file"
                    className="form-control mb-2"
                    onChange={handleFileChange}
                />
                <button
                    className="btn btn-success w-100"
                    onClick={handleFileUpload}
                    disabled={!selectedFile}
                >
                    رفع الملف
                </button>
            </div>

            {/* Existing File Display */}
            {morfakGeneral.result && (
                <div className="d-flex flex-column align-items-center mt-4">
                    <a
                        href={morfakGeneral.result}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary d-flex align-items-center gap-2"
                        style={{ width: "250px" }}
                    >
                        <i className="bi bi-file-earmark-pdf fs-5"></i>
                        <span>عرض المرفق العام</span>
                    </a>
                </div>
            )}
        </div>
    );

    return (
        <div style={{ backgroundColor: "#f1f3f5", minHeight: "100vh", paddingTop: "40px" }}>
            {morfakGeneral.err && error()}
            {morfakGeneral.loading ? loadingSpinner() : renderFiles()}
        </div>
    );
};
