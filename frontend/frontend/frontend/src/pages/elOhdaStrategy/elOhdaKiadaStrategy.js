import { Link } from "react-router-dom";
import image1 from "./buy.jpg";
import image2 from "./sanf.jpg";
import image3 from "./general.jpg";
import arrowBack from "./left-arrow.png";
import { useNavigate } from "react-router-dom";

export const ElOhdaKiadaStrategy = () => {
  const navigate = useNavigate();
  const baseStyle = {
    width: "280px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    textDecoration: "none",
    color: "#2d3436",
    overflow: "hidden",
    transform: "scale(1)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    display: "inline-block",
    position: "relative",
  };

  const hoverStyle = {
    transform: "scale(1.05) translateY(-8px)",
    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)",
  };

  const applyHover = (e) => {
    Object.assign(e.currentTarget.style, hoverStyle);
  };

  const removeHover = (e) => {
    Object.assign(e.currentTarget.style, baseStyle);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
      padding: "2rem",
      textAlign: "center",
      backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image3})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",

    },
    title: {
      padding:"3px",
      marginBottom: "2.5rem",
      fontSize: "2.5rem",
      fontWeight: "700",
      color: "transparent",
      background: "linear-gradient(45deg, #2d3436 0%, #007bff 100%)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      letterSpacing: "-0.5px",
    },
    cardsContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 280px)", // Fixed 2 columns
        gap: "2rem",
        maxWidth: "600px", // 280*2 + 32*2 = 600
        width: "100%",
        padding: "1rem",
        justifyContent: "center", // Center the grid items
        margin: "0 auto", // Center the container itself
      },
    imageContainer: {
      position: "relative",
      height: "180px",
      overflow: "hidden",
      "&::after": {
        content: '""',
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "40%",
        background: "linear-gradient(transparent 0%, rgba(0, 0, 0, 0.5) 100%)",
      },
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.3s ease",
    },
    cardText: {
      padding: "1.5rem",
      fontSize: "1.25rem",
      fontWeight: "600",
      position: "relative",
      zIndex: "1",
      color: "#ffffff",
      textAlign: "center",
      background: "linear-gradient(45deg, #007bff 0%, #0056b3 100%)",
    },
  };

  return (
    <div style={styles.container}>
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
      <h1 style={styles.title}> العهده الكاملة للقيادة الإستراتيجية</h1>
      <div style={styles.cardsContainer}>
        <Link
          to="/moshtarayatStrategy"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة حساب الصنف"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt=" مشتريات" style={styles.image} />
          </div>
          <div style={styles.cardText}>مشتريات </div>
        </Link>
        <Link
          to="/elOhdaKiadaHesabSanfStrategy"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة حساب الصنف"
        >
          <div style={styles.imageContainer}>
            <img src={image2} alt=" حساب الصنف" style={styles.image} />
          </div>
          <div style={styles.cardText}> حساب الصنف </div>
        </Link>
        <Link
          to="/hesabElSanfKamelStrategy"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة حساب الصنف"
        >
          <div style={styles.imageContainer}>
            <img src={image2} alt=" حساب الصنف كامل" style={styles.image} />
          </div>
          <div style={styles.cardText}>حساب الصنف كامل </div>
        </Link>
      </div>
    </div>
  );
};