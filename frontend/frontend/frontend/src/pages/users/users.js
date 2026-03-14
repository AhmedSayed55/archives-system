import { useEffect, useState, useRef } from "react";
import image1 from "./Desktop-Multiple-Users-1.jpg";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import arrowBack from "./left-arrow.png";

export const Users = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();
    const tableRef = useRef(null);

    const [user, setUser] = useState({
        loading: true,
        result: [],
        err: null,
    });

    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setUser({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/users", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {

                setUser({
                    loading: false,
                    result: response.data.users || [],
                    err: null,
                });
            })
            .catch((error) => {
                setUser({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذا المستخدم ؟")) return;

        axios
            .delete(`http://localhost:3001/api/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                setUser((prevState) => ({
                    ...prevState,
                    result: prevState.result.filter((item) => item.id !== id),
                }));
            })
            .catch((error) => {
                alert(error.response?.data?.message || "حدث خطأ أثناء الحذف");
            });
    };

    const loadingSpinner = () => (
        <div className="container h-100">
            <div className="row h-100 justify-content-center align-items-center">
                <div className="spinner-border" role="status">
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        </div>
    );

    const error = () => (
        <div className="container">
            <div className="row">
                {user.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    
    const renderTable = () => (
        
        <div className="mt-3" dir="rtl">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <button
                        className="btn btn-success me-2"
                        onClick={() => navigate("/createUser")}
                    >
                        إضافة مستخدم
                    </button>
                </div>
            </div>

            <table
                ref={tableRef}
                className="table table-bordered border-primary text-end text-center"
                style={{
                    backgroundColor: 'white',
                    tableLayout: 'fixed',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    whiteSpace: 'pre-wrap',
                }}
            >
                <thead>
                    <tr>
                        <th style={{ backgroundColor: '#f8f9fa' , width:"3%" }}>م</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>اسم المستخدم</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>كلمة المرور</th>
                        <th style={{ backgroundColor: '#f8f9fa'  }}>الصلاحية</th>
                        <th style={{ backgroundColor: '#f8f9fa' ,width:"10%" }}></th>
                    </tr>
                </thead>
                <tbody>
                    {user.result.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.userName}</td>
                            <td>{item.password}</td>
                            <td>{item.role}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-warning mx-1"
                                    onClick={() => navigate(`/updateUser/${item.id}`)}
                                >
                                    <i class="bi bi-pencil-square"></i>
                                </button>
                                <button
                                    className="btn btn-sm btn-danger mx-1"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    <i className="bi bi-trash3-fill"></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    );

    return (
        <div style={{
             backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image1})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
             backgroundColor: "#f8f9fa", minHeight: "100vh", padding: "20px", position: "relative" }}>
            {/* Back Button */}
            <button
                onClick={() => navigate("/HomePage")}
                style={{
                    position: "absolute",
                    top: "0px",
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
                padding: "3px",
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "transparent",
                background: "linear-gradient(45deg, #2d3436 0%,rgb(60, 87, 116) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                letterSpacing: "-0.5px",
            }}>
                قائمة المستخدمين
            </h2>

            {user.err && error()}
            {user.loading ? loadingSpinner() : renderTable()}
        </div>
    );
};
