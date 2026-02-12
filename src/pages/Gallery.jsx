import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Gallery() {
  const nav = useNavigate();

  const [liked, setLiked] = useState({});
  const [showLove, setShowLove] = useState(false);
  const [hearts, setHearts] = useState([]);

  const images = [
    "/images/1.jpeg","/images/2.jpeg","/images/3.jpeg",
    "/images/4.jpeg","/images/5.jpeg","/images/6.jpeg",
    "/images/7.jpeg","/images/8.jpeg","/images/9.jpeg",
    "/images/10.jpeg","/images/11.jpeg","/images/12.jpeg",
    "/images/13.jpeg","/images/14.jpeg","/images/15.jpeg",
  ];

  const videos = [
    "/videos/4.mp4",
    "/videos/2.mp4",
    "/videos/3.mp4",
    "/videos/1.mp4",
    "/videos/5.mp4",
  ];

  const handleLike = (key) => {
    if (!liked[key]) {
      setLiked((prev) => ({ ...prev, [key]: true }));
      setShowLove(true);
      setTimeout(() => setShowLove(false), 2000);

      const newHearts = Array.from({ length: 120 }).map((_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        size: Math.random() * 25 + 18,
        duration: Math.random() * 4 + 4,
      }));

      setHearts((prev) => [...prev, ...newHearts]);

      setTimeout(() => {
        setHearts((prev) =>
          prev.filter((h) => !newHearts.some((nh) => nh.id === h.id))
        );
      }, 6000);
    }
  };

  return (
    <div style={styles.page}>
      <style>{`

/* ================= TITLE ANIMATION ================= */

@keyframes titleSlide {
  from { opacity: 0; transform: translateY(60px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes underlineGrow {
  from { width: 0%; }
  to { width: 60%; }
}

.sectionTitle {
  position: relative;
  text-align: center;
  margin-bottom: 60px;
  font-size: 42px;
  font-weight: 900;
  color: white;
  animation: titleSlide 1s ease forwards;
}

.sectionTitle::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -12px;
  transform: translateX(-50%);
  height: 4px;
  width: 0%;
  background: white;
  border-radius: 10px;
  animation: underlineGrow 1.2s ease forwards;
}

/* ================= CARD ================= */

.galleryCard {
  width: 92%;
  max-width: 1200px;
  padding: 30px;
  background: #ffffff20;
  backdrop-filter: blur(14px);
  border-radius: 25px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 25px;
}

@keyframes cardEntry {
  from { opacity: 0; transform: translateY(40px) scale(0.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.mediaCard {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.25);
  cursor: pointer;
  transition: 0.4s ease;
  animation: cardEntry 0.8s ease;
}

.mediaCard:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 25px 55px rgba(0,0,0,0.4);
}

/* ================= IMAGE ================= */

.verticalImage img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
  transition: 0.4s ease;
}

.mediaCard:hover img {
  transform: scale(1.08);
}

/* Shine effect only for images */

.verticalImage::after {
  content: "";
  position: absolute;
  top: 0;
  left: -120%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    120deg,
    rgba(255,255,255,0),
    rgba(255,255,255,0.7),
    rgba(255,255,255,0)
  );
  transform: skewX(-25deg);
  pointer-events: none;
}

.verticalImage:hover::after {
  animation: imageShine 0.8s ease forwards;
}

@keyframes imageShine {
  0% { left: -120%; }
  100% { left: 150%; }
}

/* ================= VIDEO ================= */

.verticalVideo video {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
  transition: 0.4s ease;
}

.mediaCard:hover video {
  transform: scale(1.08);
}

/* ================= PLAY ICON ================= */

.playIcon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 40px;
  color: white;
  background: rgba(0,0,0,0.6);
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  transition: 0.4s;
}

.mediaCard:hover .playIcon {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.5);
}

/* ================= HEART ================= */

.hoverHeart {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 28px;
  cursor: pointer;
  z-index: 10;
  transition: 0.3s;
}

.hoverHeart:hover {
  transform: scale(1.2);
}

/* ================= FLOATING HEART ================= */

@keyframes heartFloat {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-120vh); opacity: 0; }
}

.floatingHeart {
  position: fixed;
  bottom: 0;
  pointer-events: none;
  z-index: 5000;
}

.v-btn {
  margin-top: 50px;
  padding: 12px 30px;
  border: none;
  border-radius: 30px;
  font-weight: bold;
  cursor: pointer;
  background: #fff;
  color: #ff3d6e;
  transition: 0.3s;
}

.v-btn:hover {
  transform: scale(1.08);
}

.loveOverlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(6px);
  z-index: 6000;
}

.loveBox {
  background: #fff;
  color: #ff3d6e;
  padding: 22px 50px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 22px;
}

      `}</style>

      <div className="galleryCard">

        <h1 className="sectionTitle">📸 Our Memories</h1>

        <div className="grid">
          {images.map((src, i) => {
            const key = "img-" + i;
            return (
              <div className="mediaCard verticalImage" key={key}>
                <img src={src} alt="memory" />
                <span className="hoverHeart" onClick={() => handleLike(key)}>
                  {liked[key] ? "❤️" : "🤍"}
                </span>
              </div>
            );
          })}
        </div>

        <h1 className="sectionTitle" style={{ marginTop: "100px" }}>
          🎥 Video Memories
        </h1>

        <div className="grid">
          {videos.map((src, i) => {
            const key = "vid-" + i;
            return (
              <div className="mediaCard verticalVideo" key={key}>
                <video
                  src={src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => e.target.play()}
                  onMouseLeave={(e) => e.target.pause()}
                />
                <div className="playIcon">▶</div>
                <span className="hoverHeart" onClick={() => handleLike(key)}>
                  {liked[key] ? "❤️" : "🤍"}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center" }}>
          <button className="v-btn" onClick={() => nav(-1)}>
            Back 💖
          </button>
        </div>

      </div>

      {showLove && (
        <div className="loveOverlay">
          <div className="loveBox">Thank you for your love 💖</div>
        </div>
      )}

      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floatingHeart"
          style={{
            left: heart.left + "vw",
            fontSize: heart.size + "px",
            animation: "heartFloat " + heart.duration + "s linear forwards",
          }}
        >
          ❤️
        </span>
      ))}

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#ff758c,#ff7eb3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 0",
    overflow: "hidden",
  },
};
