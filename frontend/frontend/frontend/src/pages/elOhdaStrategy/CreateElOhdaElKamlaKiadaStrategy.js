import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import arrowBack from "./left-arrow.png";

export const AddElOhdaElKamlaKiadaStrategy = () => {
    const navigate = useNavigate();
    const { token } = getAuthToken();

    const [state, setState] = useState({
        loading: false,
        err: null,
    });

    const form = useRef({
        maalomat_Elnezam: "",
        halet_eletesal: "",
        moasafat_elgehaz: "",
        tasalsoly: "",
        mosalsal_khas: "",
        maokefElSarf: "",
        type: "",
        location: "",
        brand: "",
        elmodel: "",
        elfaraa_elkhas: "",
        elmaokef_men_elohda: "",
        attachment: "",
    });

    const submit = (e) => {
        e.preventDefault();
        setState({ ...state, loading: true });

        const formData = new FormData();
        formData.append("maalomat_Elnezam", form.current.maalomat_Elnezam.value);
        formData.append("halet_eletesal", form.current.halet_eletesal.value);
        formData.append("moasafat_elgehaz", form.current.moasafat_elgehaz.value);
        formData.append("tasalsoly", form.current.tasalsoly.value);
        formData.append("mosalsal_khas", form.current.mosalsal_khas.value);
        formData.append("maokefElSarf", form.current.maokefElSarf.value);
        formData.append("type", form.current.type.value);
        formData.append("location", form.current.location.value);
        formData.append("brand", form.current.brand.value);
        formData.append("elmodel", form.current.elmodel.value);
        formData.append("elfaraa_elkhas", form.current.elfaraa_elkhas.value);
        formData.append("elmaokef_men_elohda", form.current.elmaokef_men_elohda.value);

        // ✅ File field must be .files[0]
        formData.append("attachment", form.current.attachment.files[0]);

        axios
            .post("http://localhost:3001/api/ElOhdaElKamlaElStrategy", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data", // very important
                },
            })
            .then(() => {
                setState({ ...state, loading: false });
                navigate("/HesabElsanfKamelStrategy");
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
                onClick={() => navigate("/hesabElSanfKamelStrategy")}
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
                        <div style={styles.header}>إضافة جديد</div>
                        <form onSubmit={submit} >
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.maalomat_Elnezam = val;
                                }}
                                placeholder="معلومات النظام"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.halet_eletesal = val;
                                }}
                                placeholder="حالة الإتصال"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.moasafat_elgehaz = val;
                                }}
                                placeholder=" مواصفات الجهاز"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.tasalsoly = val;
                                }}
                                placeholder=" التسلسلى"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.mosalsal_khas = val;
                                }}
                                placeholder="مسلسل خاص"
                                type="text"
                                required
                            >
                            </input>
                            <select
                                defaultValue=""
                                style={styles.input}
                                ref={(val) => { form.current.maokefElSarf = val; }}
                                required
                            >
                                <option value="" disabled hidden>
                                    موقف الصرف
                                </option>
                                <option value="مشتريات">مشتريات</option>
                                <option value="حساب صنف">حساب صنف</option>
                            </select>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.type = val;
                                }}
                                placeholder="النوع"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.brand = val;
                                }}
                                placeholder="الماركة"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.elmodel = val;
                                }}
                                placeholder="الموديل"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.location = val;
                                }}
                                placeholder="الموقع"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.elfaraa_elkhas = val;
                                }}
                                placeholder="الفرع الخاص"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.elmaokef_men_elohda = val;
                                }}
                                placeholder="الموقف من العهده"
                                type="text"
                                required
                            >
                            </input>
                            <input
                                dir="rtl"
                                style={styles.input}
                                ref={(val) => {
                                    form.current.attachment = val;
                                }}
                                placeholder="المرفق"
                                type="file"
                                required
                            >
                            </input>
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
