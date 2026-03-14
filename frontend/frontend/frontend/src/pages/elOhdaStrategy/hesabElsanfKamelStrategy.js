import { useEffect, useState, useRef } from "react";
import axios from "axios";
import image1 from "./general.jpg";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import arrowBack from "./left-arrow.png";
import HesabElsanfElkamelPDF from "./HesabElsanfElkamelPDF";
import { PDFDownloadLink } from "@react-pdf/renderer";

export const HesabElsanfKamelStrategy = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();
    const tableRef = useRef(null);

    const [hesabKamel, setHesabKamel] = useState({
        loading: true,
        result: [],
        err: null,
    });

    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setHesabKamel({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/ElOhdaElKamlaElStrategy", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setHesabKamel({
                    loading: false,
                    result: response.data.data || [],
                    err: null,
                });
            })
            .catch((error) => {
                setHesabKamel({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذا الحساب ؟")) return;

        axios
            .delete(`http://localhost:3001/api/ElOhdaElKamlaElStrategy/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                setHesabKamel((prevState) => ({
                    ...prevState,
                    result: prevState.result.filter((item) => item.id !== id),
                }));
            })
            .catch((error) => {
                alert(error.response?.data?.message || "حدث خطأ أثناء الحذف");
            });
    };

    // const handleExportPdf = async () => {
    //     const input = tableRef.current;
    //     try {
    //         const canvas = await html2canvas(input, {
    //             scale: 2,
    //             useCORS: true,
    //             logging: true,
    //         });

    //         const imgData = canvas.toDataURL('image/png');
    //         const pdf = new jsPDF('l', 'mm', 'a4');
    //         const imgWidth = 297;
    //         const imgHeight = (canvas.height * imgWidth) / canvas.width;

    //         pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    //         pdf.save('تقرير العهده الكاملة للقيادة الإستراتيجية .pdf');
    //     } catch (error) {
    //         alert('فشل في تصدير الملف: ' + error.message);
    //     }
    // };

    const loadingSpinner = () => (
        <div className="h-100">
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
                {hesabKamel.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTable = () => (
        <div className="mt-3" dir="rtl">

            <button
                onClick={() => navigate("/elOhdaKiadaStrategy")}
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
                background: "linear-gradient(45deg, #2d3436 0%, #007bff 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                letterSpacing: "-0.5px",
            }}>
                حساب الصنف الكامل العهده الكاملة للقيادة الإستراتيجية
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <PDFDownloadLink
                        document={<HesabElsanfElkamelPDF data={hesabKamel.result} />}
                        fileName="تقرير حساب الصنف الكامل لعهدة القيادة الإستراتيجية.pdf"
                    >
                        {({ loading }) =>
                            loading ? 'جاري التحميل...' : <button className="btn btn-warning">تصدير PDF</button>
                        }
                    </PDFDownloadLink>
                    <button
                        className="btn btn-success me-2"
                        onClick={() => navigate("/addElOhdaElKamlaKiadaStrategy")}
                    >
                        إضافة حساب
                    </button>
                </div>
            </div>

            <table
                ref={tableRef}
                className="table table-bordered border-primary text-end text-center"
                style={{
                    backgroundColor: 'white',
                    tableLayout: 'fixed',        // يجعل الأعمدة لها عرض ثابت
                    wordBreak: 'break-word',     // يكسر الكلمات الطويلة
                    overflowWrap: 'break-word',  // يكسر الكلمات الطويلة بطريقة مرتبة
                    whiteSpace: 'pre-wrap',      // يحترم الفراغات ويكسر عند الحاجة
                }}
            >
                <thead>
                    <tr>
                        <th style={{ backgroundColor: '#f8f9fa',width:"3%" }}>م</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>معلومات النظام</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>حالة اللإتصال</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>مواصفات الجهاز</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>التسلسلى </th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>مسلسل خاص</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>موقف الصرف</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>النوع</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الموقع</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الماركة</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الموديل</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الفرع الخاص</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الموقف من العهده</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}></th>
                    </tr>
                </thead>
                <tbody>
                    {hesabKamel.result.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.maalomat_Elnezam}</td>
                            <td>{item.halet_eletesal}</td>
                            <td>{item.moasafat_elgehaz}</td>
                            <td>{item.tasalsoly}</td>
                            <td>{item.mosalsal_khas}</td>
                            <td>{item.maokefElSarf}</td>
                            <td>{item.type}</td>
                            <td>{item.location}</td>
                            <td>{item.brand}</td>
                            <td>{item.elmodel}</td>
                            <td>{item.elfaraa_elkhas}</td>
                            <td>{item.elmaokef_men_elohda}</td>
                            <td className="text-center">
                                <a
                                    href={item.attachment}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-sm btn-primary mx-1"
                                >
                                    <i className="bi bi-filetype-pdf"></i>
                                </a>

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
        <div style={{ backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image1})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
         minHeight: "100vh", 
         padding: "20px" }}>
            {hesabKamel.err && error()}
            {hesabKamel.loading ? loadingSpinner() : renderTable()}
        </div>
    );
};