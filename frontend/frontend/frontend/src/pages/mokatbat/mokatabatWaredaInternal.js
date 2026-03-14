import { useEffect, useState, useRef } from "react";
import axios from "axios";
import image1 from "./general.jpg";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import arrowBack from "./left-arrow.png";

export const MokatabatWaredaInternal = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();
    const tableRef = useRef(null);

    const [searchQuery, setSearchQuery] = useState("");

    const [mokatbat, setMokatbat] = useState({
        loading: true,
        result: [],
        err: null,
    });
    // pagination state:
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 20;

    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setMokatbat({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/MokatabatWaredaInternal", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setMokatbat({
                    loading: false,
                    result: response.data.data || [],
                    err: null,
                });

                setCurrentPage(1);
                
            })
            .catch((error) => {
                setMokatbat({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذه المكاتبة ؟")) return;

        axios
            .delete(`http://localhost:3001/api/MokatabatWaredaInternal/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                setMokatbat((prevState) => ({
                    ...prevState,
                    result: prevState.result.filter((item) => item.id !== id),
                }));
            })
            .catch((error) => {
                alert(error.response?.data?.message || "حدث خطأ أثناء الحذف");
            });
    };

    const filtered = mokatbat.result.filter((item) => {
        const q = searchQuery.toLowerCase();
        return (
            item.code?.toLowerCase().includes(q) ||
            item.topic?.toLowerCase().includes(q) ||
            item.date?.toLowerCase().includes(q) ||
            item.elGehaElWaredMenha?.toLowerCase().includes(q) ||
            item.elGehaElSaderLaha?.toLowerCase().includes(q)
        );
    });

    // pagination calculations
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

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
                {mokatbat.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTable = () => (
        <>

            <button
                onClick={() => navigate("/mokatbatInternal")}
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
            <div className="mt-3" dir="rtl">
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
                    مكاتبات واردة داخلية
                </h2>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    {/* Add New button on the left */}
                    <button
                        className="btn btn-success"
                        onClick={() => navigate("/createMokatbatWaredaInternal")}
                    >
                        إضافة مكاتبة
                    </button>

                    {/* Search box on the right */}
                    {/* <div className="input-group" style={{ maxWidth: "400px", direction: "rtl" }}>
                        <input
                            type="text"
                            id="searchAll"
                            className="form-control shadow-sm rounded-end"
                            placeholder="ابحث في الكود، الموضوع، التاريخ، الجهة..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                borderRight: "none",
                                borderTopLeftRadius: "0.375rem",
                                borderBottomLeftRadius: "0.375rem"
                            }}
                        />
                        <span className="input-group-text bg-white border-start-0 rounded-start">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                    </div> */}

                    <div style={{ position: "relative", maxWidth: "400px", direction: "rtl" }}>
 <span
    style={{
      position: "absolute",
      top: "50%",
      left: "10px",
      transform: "translateY(-50%)",
      color: "#999",
      pointerEvents: "none", // allows click through to the input
      fontSize: "16px"
    }}
  >
    🔍
  </span>
  <input
    type="text"
    className="form-control shadow-sm"
    placeholder="ابحث في الكود، الموضوع، التاريخ، الجهة... "
    value={searchQuery}
    onChange={(e) => {
      setSearchQuery(e.target.value);
      setCurrentPage(1);
    }}
    />
</div>

                </div>



                <table
                    ref={tableRef}
                    className="table table-bordered border-primary text-center"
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
                            <th style={{ backgroundColor: '#f8f9fa', width: "2.5%" }}>م</th>
                            <th style={{ backgroundColor: '#f8f9fa' }}>الكود</th>
                            <th style={{ backgroundColor: '#f8f9fa', width: '40%' }}>الموضوع</th>
                            <th style={{ backgroundColor: '#f8f9fa' }}>الجهة الوارد منها</th>
                            <th style={{ backgroundColor: '#f8f9fa' }}>الجهة الصادر لها</th>
                            <th style={{ backgroundColor: "#f8f9fa" }}></th>
                            <th style={{ backgroundColor: '#f8f9fa' }}>التاريخ</th>
                            {/* <th style={{ backgroundColor: '#f8f9fa' }}> عدد المرفقات </th> */}
                            {/* <th style={{ backgroundColor: '#f8f9fa' }}>مرفق صورة</th>
                            <th style={{ backgroundColor: '#f8f9fa' }}>مرفق pdf</th>
                            <th style={{ backgroundColor: "#f8f9fa" }}>عمليات</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {pageItems
                            .map((item, idx) => (

                                <tr key={item.id}>
                                    <td>{startIdx + idx + 1}</td>
                                    <td>{item.code}</td>
                                    <td >{item.topic}</td>
                                    <td>{item.elGehaElWaredMenha}</td>
                                    <td>{item.elGehaElSaderLaha}</td>
                                    <td style={{ display: "flex", justifyContent: "center", alignItems: "center"}} >
                                        {/* Images Button */}
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={() => navigate(`/mkatabatWaredaInternalImages/${item.id}`)}
                                            disabled={item.image == null}
                                            title={!item.imagePaths || item.imagePaths.length === 0 ? "" : ""}
                                        >
                                            <i className="bi bi-images"></i>
                                        </button>

                                        {/* PDF Button */}
                                        <button
                                            className="btn btn-sm btn-primary mx-1"
                                            disabled={item.filePdf == null}
                                            onClick={() => {
                                                if (item.filePdf !=null) {
                                                    window.open(item.filePdf, "_blank", "noopener,noreferrer");
                                                }
                                            }}
                                            //title={!item.filePdf ? "لا يوجد ملف PDF" : ""}
                                        >
                                            <i className="bi bi-filetype-pdf"></i>
                                        </button>

                                        {/* Delete Button */}
                                        <button
                                            className="btn btn-sm btn-danger mx-1"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <i className="bi bi-trash3-fill"></i>
                                        </button>
                                    </td>
                                    
                                    <td>{item.date}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
                {/* Pagination Controls */}
                <nav aria-label="Page navigation">
                    <div style={{ overflowX: "auto" }}>
                        <ul className="pagination justify-content-center flex-wrap">
                            <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                                <button
                                    className="page-link"
                                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                                >
                                    السابق
                                </button>
                            </li>
                            {Array.from({ length: totalPages }, (_, i) => (
                                <li
                                    key={i + 1}
                                    className={`page-item ${currentPage === i + 1 && "active"
                                        }`}
                                >
                                    <button
                                        className="page-link"
                                        onClick={() => setCurrentPage(i + 1)}
                                    >
                                        {i + 1}
                                    </button>
                                </li>
                            ))}
                            <li
                                className={`page-item ${currentPage === totalPages && "disabled"
                                    }`}
                            >
                                <button
                                    className="page-link"
                                    onClick={() =>
                                        setCurrentPage((p) => Math.min(p + 1, totalPages))
                                    }
                                >
                                    التالي
                                </button>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </>
    );

    return (
        <div style={{ backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image1})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
         minHeight: "100vh",
          padding: "20px" }}>
            {mokatbat.err && error()}
            {mokatbat.loading ? loadingSpinner() : renderTable()}
        </div>
    );
};