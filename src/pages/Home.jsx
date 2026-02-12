import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div style={styles.container}>
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "%",
            position: "absolute",
            animationDelay: `${i * 0.3}s`
          }}
        >
          ❤
        </span>
      ))}

      <div style={styles.card}>
        <h1 style={styles.title}>Happy Valentine Day 💖</h1>
        <p>Thank you for opening this surprise ✨</p>
        <button style={styles.btn} onClick={() => nav("/day/0")}>
          Let’s Celebrate 🎉
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg,#ff4d6d,#ff758f)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    overflow: "hidden",
    position: "relative"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px 50px",
    borderRadius: "20px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    zIndex: 2
  },

  title: {
    animation: "float 3s ease-in-out infinite",
    marginBottom: "10px"
  },

  btn: {
    marginTop: "20px",
    padding: "12px 30px",
    fontSize: "16px",
    borderRadius: "30px",
    border: "none",
    cursor: "pointer",
    background: "#fff",
    color: "#ff4d6d",
    fontWeight: "bold"
  }
};
