import { useParams, useNavigate } from "react-router-dom";
import days from "../data/days";
import { useEffect } from "react";

export default function DayPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const day = days[id];

  if (!day) {
    nav("/");
    return null;
  }

  // 🔥 heart color per day
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--heart-color",
      day.heartColor
    );
  }, [day]);

  return (
    <div style={{ ...styles.container, background: day.bg }}>
      
      {/* 💖 FLOATING HEARTS BACKGROUND */}
      {Array.from({ length: 25 }).map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "%",
            animationDelay: Math.random() * 6 + "s"
          }}
        >
          ❤
        </span>
      ))}

      {/* 📦 MAIN CARD */}
      <div className="card" style={styles.card}>
        <h1 style={{ animation: "float 3s ease-in-out infinite" }}>
          {day.title}
        </h1>
        <h3>{day.date}</h3>

        <p style={{ margin: "20px 0", fontSize: "1.1rem" }}>
          {day.card}
        </p>

        {/* 🎵 + 🖼 Valentine Day only */}
        {day.date === "14 Feb" && (
        <div style={{ marginBottom: 15 }}>
            <button className="v-btn" onClick={() => nav("/music")}>
            🎵 Music
            </button>
            <button className="v-btn" onClick={() => nav("/gallery")}>
            🖼 Gallery
            </button>
        </div>
        )}

            <button
            className="v-btn"
            onClick={() =>
                id < days.length - 1
                ? nav(`/day/${Number(id) + 1}`)
                : nav("/thankyou")
            }
            >
            Next 💌
            </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    overflow: "hidden",
    position: "relative"
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    padding: "30px",
    borderRadius: "30px",
    textAlign: "center",
    width: "90%",
    maxWidth: "420px",
    zIndex: 2
  }
};
