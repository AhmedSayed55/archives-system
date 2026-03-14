import { useEffect, useState, useRef } from "react";
import axios from "axios";
import image1 from "./general.jpg";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import arrowBack from "./left-arrow.png";
import { PDFDownloadLink } from '@react-pdf/renderer';
import HesabElsanfPDF from './HesabElsanfPDF';



export const HesabElsanf = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();
    const tableRef = useRef(null);

    const amiriFontBase64 = 'data:font/truetype;charset=utf-8;base64,...';

    const [hesab, setHesab] = useState({
        loading: true,
        result: [],
        err: null,
    });

    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setHesab({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/hesabElsanf", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setHesab({
                    loading: false,
                    result: response.data.data || [],
                    err: null,
                });
            })
            .catch((error) => {
                setHesab({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذا الحساب ؟")) return;

        axios
            .delete(`http://localhost:3001/api/hesabElsanf/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                setHesab((prevState) => ({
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

    //         pdf.addImage(imgData, 'PNG', 0, 25, imgWidth, imgHeight);
    //         pdf.save('تقرير حساب الصنف.pdf');
    //     } catch (error) {
    //         alert('فشل في تصدير الملف: ' + error.message);
    //     }
    // };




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
                {hesab.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTable = () => (
        <div className=" mt-3" dir="rtl">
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
                حساب الصنف
            </h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    {/* <button
                        className="btn btn-warning me-2"
                        onClick={handleExportPdf}
                    >
                        تصدير إلى PDF
                    </button> */}
                    <PDFDownloadLink
                        document={<HesabElsanfPDF data={hesab.result} />}
                        fileName="تقرير حساب الصنف.pdf"
                    >
                        {({ loading }) =>
                            loading ? 'جاري التحميل...' : <button className="btn btn-warning">تصدير PDF</button>
                        }
                    </PDFDownloadLink>
                    <button
                        className="btn btn-primary me-2"
                        onClick={() => navigate("/add-morfakGeneral")}
                    >
                        المرفق العام
                    </button>
                    <button
                        className="btn btn-success me-2"
                        onClick={() => navigate("/add-hesabSanf")}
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
                    tableLayout: 'fixed',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    whiteSpace: 'pre-wrap',
                }}
            >
                <thead>
                    <tr>
                        <th style={{ backgroundColor: '#f8f9fa', width: "3%" }}>م</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>السريال</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الإسم</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>صفحة/دفتر</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>المتبقى من العهده</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الحالة</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>الصنف</th>
                        {/* <th style={{ backgroundColor: '#f8f9fa' }}>المرفق</th>
                        <th style={{ backgroundColor: '#f8f9fa' }}>عمليات</th> */}
                        <th style={{ backgroundColor: '#f8f9fa', width: "10%" }}></th>
                    </tr>
                </thead>
                <tbody>
                    {hesab.result.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.serial}</td>
                            <td>{item.name}</td>
                            <td>{item.safha_dafter}</td>
                            <td>{item.ohda_remaining}</td>
                            <td>{item.elHala}</td>
                            <td>{item.elSanf}</td>
                            <td className="text-center">
                                <a
                                    href={item.hesab_attachment}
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
        <div className="p-4 shadow-sm rounded"
        style={{  backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "100vh"}}>
            {/* Back Button */}
            <button
                onClick={() => navigate("/elOhda")}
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

            {hesab.err && error()}
            {hesab.loading ? loadingSpinner() : renderTable()}
        </div>
    );
};



