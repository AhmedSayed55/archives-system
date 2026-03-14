import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import arrowBack from "./left-arrow.png";

export const UpdateUser = () => {
    const { id } = useParams();
    const { token } = getAuthToken();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        userName: "",
        password: "",
        role: "",
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get(`http://localhost:3001/api/users/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((res) => {
                const { userName, password, role } = res.data.user;
                setForm({ userName, password, role });
                setLoading(false);
            })
            .catch((err) => {
                setError("فشل في جلب بيانات المستخدم");
                setLoading(false);
            });
    }, [id, token]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios
            .put(`http://localhost:3001/api/users/${id}`, form, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                alert("تم تحديث المستخدم بنجاح");
                navigate("/users");
            })
            .catch((err) => {
                alert(err.response?.data?.message || "فشل في تحديث المستخدم");
            });
    };

    if (loading) return <div className="text-center mt-5">جاري التحميل...</div>;
    if (error) return <div className="alert alert-danger text-center mt-5">{error}</div>;

    return (
        <div className="container mt-5" dir="rtl">
            <h2 className="text-center mb-4">تعديل المستخدم</h2>
            <button
                onClick={() => navigate("/users")}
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
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">اسم المستخدم</label>
                    <input
                        type="text"
                        name="userName"
                        value={form.userName}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">كلمة المرور</label>
                    <input
                        type="text"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">الصلاحية</label>
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="form-control"
                        required
                    >
                        <option value={form.role} disabled>{form.role}</option>
                        <option value="Admin">Admin</option>
                        <option value="Member">Member</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">تحديث</button>
            </form>
        </div>
    );
};
