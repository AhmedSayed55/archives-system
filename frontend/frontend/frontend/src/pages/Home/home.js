import { Link } from "react-router-dom";
import image1 from "./image1.jpg";
import image2 from "./image2.jpg";
import image3 from "./lib.png";
import image4 from "./image4.jpg";
import image5 from "./image5.png";
import image6 from "./general.jpg";
import { getAuthToken } from "../../services/auth";

export const Home = () => {  
    const { token , user } = getAuthToken();
    console.log(user);
    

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
      backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image6})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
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
        gridTemplateColumns: "repeat(4, 280px)", // Fixed 2 columns
        gap: "2rem",
        maxWidth: "600px", // 280*2 + 32*2 = 600
        width: "100%",
        padding: "1rem",
        justifyContent: "center", // Center the grid items
        margin: "0 auto", // Center the container itself
      },
      cardsContainerMember: {
        display: "grid",
        gridTemplateColumns: "repeat(2, 280px)", // Fixed 2 columns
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
      <h1 style={styles.title}>ارشيف فرع نظم المعلومات</h1>
      <div style={user.role === "Admin" ? styles.cardsContainer : styles.cardsContainerMember}>
        <Link
          to="/mokatbat"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="المكاتبات" style={styles.image} />
          </div>
          <div style={styles.cardText}>المكاتبات</div>
        </Link>

        <Link
          to="/elOhda"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
        >
          <div style={styles.imageContainer}>
            <img src={image3} alt="العهدة" style={styles.image} />
          </div>
          <div style={styles.cardText}>العهدة</div>
        </Link>

        {user.role === "Admin" && <Link
          to="/elMakzan"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
        >
          <div style={styles.imageContainer}>
            <img src={image2} alt="مخزن المستلزمات" style={styles.image} />
          </div>
          <div style={styles.cardText}>مخزن المستلزمات</div>
        </Link>}

        {user.role === "Admin" && <Link
          to="/users"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
        >
          <div style={styles.imageContainer}>
            <img src={image5} alt="إدارة المستخدمين" style={styles.image} />
          </div>
          <div style={styles.cardText}>إدارة المستخدمين</div>
        </Link>}
      </div>
    </div>
  );
};