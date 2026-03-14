import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";


export const Paper = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();

    const [papers, setPapers] = useState({
        loading: true,
        result: [],
        err: null,
    });

    // Fetch data
    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setPapers({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/paper", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setPapers({
                    loading: false,
                    result: response.data.data || [],
                    err: null,
                });
            })
            .catch((error) => {
                setPapers({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    // ✅ Handle delete
    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذه الرزمة؟")) return;

        axios
            .delete(`http://localhost:3001/api/paper/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                // Remove the deleted item from state
                setPapers((prevState) => ({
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
                {papers.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTable = () => (
        <div className="container mt-3" dir="rtl">
          {/* Actions and Counter */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            {/* Counter with simple nice design */}
            <div className="bg-light border rounded p-2 shadow-sm d-flex align-items-center">
              <span className="fw-bold text-secondary me-2">عدد الرزم : <span className="badge bg-primary fs-6">{papers.result.length}</span></span>
              <span className="badge bg-primary fs-6"></span>
            </div>
      
            {/* Add new record button */}
            <button
              className="btn btn-success"
              onClick={() => navigate("/add-paper")}
            >
              إضافة رزمة جديدة
            </button>
          </div>
      
          {/* Table */}
          <table className="table table-bordered border-primary text-end">
            <thead>
              <tr>
                <th>مسلسل</th>
                <th>النوع</th>
                <th>عمليات</th>
              </tr>
            </thead>
            <tbody>
              {papers.result.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger mx-1"
                      onClick={() => handleDelete(item.id)}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      


    return (
        <>
        <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh", padding: "20px" }}>
            {papers.err && error()}
            {papers.loading ? loadingSpinner() : renderTable()}
        </div>
        </>
    );
};
