import { Link , useNavigate} from "react-router-dom";
import image1 from "./image1.jpg";
import image2 from "./image2.jpg";
import image3 from "./lib.png";
import arrowBack from "./left-arrow.png";

export const ElMakzan = () => {

  
  const navigate = useNavigate(); // Initialize the navigation hook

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
      //justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,rgb(255, 255, 255) 0%, #e9ecef 100%)",
      padding: "2rem",
      textAlign: "center",
        backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(233,236,239,0.85)), url(${image3})`,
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
        gridTemplateColumns: "repeat(3, 280px)", // Fixed 2 columns
        gap: "3rem",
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
    backButton: {
      position: "absolute",
      top: "60px",
      left: "20px",
      cursor: "pointer",
      border: "none",
      backgroundColor: "rgba(120, 120, 138, 0.15)",
      padding: "10px",
      borderRadius: "50%",
      boxShadow: "0 4px 12px rgba(134, 134, 151, 0.15)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      opacity:"70%",
    },
    backIcon: {
      width: "24px",
      height: "24px",
    },
  };

  return (
    <div style={styles.container}>
           <button
        style={styles.backButton}
        onClick={() => navigate("/HomePage")}
      >
        <img src={arrowBack} alt="رجوع" style={styles.backIcon} />
      </button>
      <h1 style={styles.title}>إدارة المخزن</h1>
      <div style={styles.cardsContainer}>
        {/* <Link
          to="/habarat"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الحبارات"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الحبارات" style={styles.image} />
          </div>
          <div style={styles.cardText}>حبارات</div>
        </Link>

        <Link
          to="/paper"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image2} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>الورق</div>
        </Link> */}

        <Link
          to="/habara2055type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>2055</div>
        </Link>

        <Link
          to="/habara3015type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>3015</div>
        </Link>

        {/* <Link
          to="/Habara3005type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>3005</div>
        </Link>

        <Link
          to="/Habara3320type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>3320</div>
        </Link>

        <Link
          to="/Habara5722type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>5722</div>
        </Link>

        <Link
          to="/Habara4318type"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>4318</div>
        </Link>

        <Link
          to="/HabaraBlacktype"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>سوداء</div>
        </Link>

        <Link
          to="/HabaraBluetype"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>زرقاء</div>
        </Link>

        <Link
          to="/HabaraYellowtype"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}>صفراء</div>
        </Link>

        <Link
          to="/HabaraRedtype"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image1} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}> حمراء</div>
        </Link> */}

        <Link
          to="/PapersType"
          style={{ ...baseStyle }}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          aria-label="الانتقال إلى إدارة الورق"
        >
          <div style={styles.imageContainer}>
            <img src={image2} alt="إدارة الورق" style={styles.image} />
          </div>
          <div style={styles.cardText}> الورق </div>
        </Link>

      </div>
    </div>
  );
};