import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Music() {
  const nav = useNavigate();

  const [show, setShow] = useState(false);
  const [currentVideo, setCurrentVideo] = useState("");

  useEffect(() => {
    setShow(true);
  }, []);

  const categories = [
    {
      name: "fvt ***",
      color: "#ffe259",
      videoId: "ioWkx6WRH2I"
    },
    {
      name: "Happy 😄",
      color: "#ffdd59",
      videoId: "9udS0mpi1L4"
    },
    {
      name: "Sad 😢",
      color: "#89f7fe",
      videoId: "a9Hxkc9YxGE"
    },
    {
      name: "Romantic 💖",
      color: "#ff9a9e",
      videoId: "5qIJ7tQ2QbM"
    },
    {
      name: "Party 🕺",
      color: "#fbc2eb",
      videoId: "Iv7ls3mzPOU"
    },
    {
      name: "Chill 🌙",
      color: "#a1c4fd",
      videoId: "1NoXtlEXWJg"
    },
    {
      name: "Badmoshi 😎",
      color: "#fddb92",
      videoId: "cl0a3i2wFcc"
    },
    {
      name: "Motivational 🔥",
      color: "#f6d365",
      videoId: "gg1tN-gkcwk"
    }
  ];

  const playVideo = (id) => {
    setCurrentVideo(id);
  };

  return (
    <div style={styles.container}>
      <div
        className="mainCard"
        style={{
          ...styles.card,
          transform: show ? "scale(1)" : "scale(0.9)",
          opacity: show ? 1 : 0
        }}
      >
        <h1 className="title">Choose Your Mood 🎧</h1>
        <p className="sub">Mood select → Song auto play 🎶</p>

        <div style={styles.grid}>
          {categories.map((c, i) => (
            <div
              key={i}
              className="playlistCard"
              style={{
                background: `linear-gradient(135deg, ${c.color}, #ffffff66)`
              }}
              onClick={() => playVideo(c.videoId)}
            >
              {c.name}
            </div>
          ))}
        </div>

        {currentVideo && (
          <div style={{ marginTop: 20 }}>
            <iframe
              width="100%"
              height="200"
              src={`https://www.youtube.com/embed/${currentVideo}?autoplay=1`}
              title="YouTube player"
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ borderRadius: 20 }}
            ></iframe>
          </div>
        )}

        <button className="v-btn" onClick={() => nav("/")}>
          ⬅ Home
        </button>
      </div>

      <style>{`
        .mainCard{
          animation: float 4s ease-in-out infinite;
        }
        .title{font-size:28px}
        .sub{font-size:14px;opacity:0.8}
        .playlistCard{
          padding:18px;
          border-radius:22px;
          cursor:pointer;
          font-weight:700;
          text-align:center;
          color:#333;
          transition:0.35s;
        }
        .playlistCard:hover{
          transform:translateY(-6px) scale(1.08);
          box-shadow:0 10px 25px rgba(0,0,0,0.2);
        }
        .v-btn{
          margin-top:15px;
          padding:10px 26px;
          border:none;
          border-radius:30px;
          background:linear-gradient(135deg,#ff3d6e,#ff758f);
          color:#fff;
          cursor:pointer;
        }
        @keyframes float{
          0%{transform:translateY(0)}
          50%{transform:translateY(-10px)}
          100%{transform:translateY(0)}
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(14px)",
    padding: 30,
    borderRadius: 30,
    width: "90%",
    maxWidth: 450,
    textAlign: "center",
    color: "#fff"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: 14,
    margin: "20px 0"
  }
};
