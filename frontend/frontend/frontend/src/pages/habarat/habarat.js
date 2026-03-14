import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { useNavigate } from "react-router-dom";

export const Habarat = () => {
    const { token } = getAuthToken();
    const navigate = useNavigate();

    const [habarat, setHabarat] = useState({
        loading: true,
        result: [],
        err: null,
    });

    // Fetch data
    useEffect(() => {
        fetchPapers();
    }, [token]);

    const fetchPapers = () => {
        setHabarat({ loading: true, result: [], err: null });
        axios
            .get("http://localhost:3001/api/habara", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setHabarat({
                    loading: false,
                    result: response.data.data || [],
                    err: null,
                });
            })
            .catch((error) => {
                setHabarat({
                    loading: false,
                    result: [],
                    err: [{ msg: error.response?.data?.message || "حدث خطأ ما" }],
                });
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm("هل أنت متأكد أنك تريد حذف هذه الحبارة؟")) return;

        axios
            .delete(`http://localhost:3001/api/habara/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                // Remove the deleted item from state
                setHabarat((prevState) => ({
                    ...prevState,
                    result: prevState.result.filter((item) => item.id !== id),
                }));
            })
            .catch((error) => {
                alert(error.response?.data?.message || "حدث خطأ أثناء الحذف");
            });
    };

    // Function to count types dynamically
    const countTypes = () => {
        const typesCount = {};

        habarat.result.forEach((habara) => {
            if (typesCount[habara.name]) {
                typesCount[habara.name] += 1;
            } else {
                typesCount[habara.name] = 1;
            }
        });

        // Ensure all possible types are in the count, even with a value of 0
        const allTypes = ["G3015", "G2055", "G3005", "G3320", "G5722", "G4318", "RED", "Blue", "Yellow", "Black"];
        allTypes.forEach((type) => {
            if (!typesCount[type]) {
                typesCount[type] = 0;
            }
        });

        return typesCount;
    };

    // Function to handle adding a new Habara
    const handleAddHabara = (newHabara) => {
        setHabarat((prevState) => ({
            ...prevState,
            result: [...prevState.result, newHabara],
        }));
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
                {habarat.err.map((err, index) => (
                    <div key={index} className="col-sm-12 alert alert-danger" role="alert">
                        {err.msg}
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTable = () => {
        const typesCount = countTypes();

        return (
            <div className="container mt-3" dir="rtl">
                {/* Actions and Counter */}
                <div className="d-flex justify-content-start align-items-center mb-4 gap-4 flex-wrap">
                    {/* Counter for each type */}
                    <div className="d-flex flex-wrap gap-4 flex-grow-1">
                        {Object.keys(typesCount).map((type) => (
                            <div key={type} className="bg-light border rounded p-2 shadow-sm">
                                <span className="d-inline-flex align-items-center gap-2">
                                    <span className="fw-bold text-secondary">{type}</span>
                                    <span className="badge bg-primary fs-6">{typesCount[type]}</span>
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Add new record button */}
                    <button
                        className="btn btn-success text-nowrap"
                        onClick={() => navigate("/add-habara")}
                    >
                        إضافة حباره جديدة
                    </button>
                </div>

                {/* Table */}
                <table className="table table-bordered border-primary text-end"
                >
                    <thead>
                        <tr>
                            <th>مسلسل</th>
                            <th>النوع</th>
                            <th>عمليات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {habarat.result.map((item, index) => (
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
    };

    return (
        <>
            <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh", padding: "20px" }}>
                {habarat.err && error()}
                {habarat.loading ? loadingSpinner() : renderTable()}
            </div>
        </>
    );
};
