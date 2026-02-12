import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

const songsData = {
  happy: [
    { title: "Happy Song 1 😄", file: "/music/happy1.mp3" },
    { title: "Happy Song 2 🎉", file: "/music/happy2.mp3" },
    { title: "Happy Song 3 💃", file: "/music/happy3.mp3" }
  ],

  sad: [
    { title: "Sad Song 1 😢", file: "/music/sad1.mp3" },
    { title: "Sad Song 2 💔", file: "/music/sad2.mp3" }
  ],

  romantic: [
    { title: "Romantic Song 1 💖", file: "/music/romantic1.mp3" },
    { title: "Romantic Song 2 🌹", file: "/music/romantic2.mp3" }
  ],

  party: [
    { title: "Party Song 1 🕺", file: "/music/party1.mp3" }
  ],

  chill: [
    { title: "Chill Song 1 🌙", file: "/music/chill1.mp3" }
  ],

  devotional: [
    { title: "Bhajan 1 🙏", file: "/music/devotional1.mp3" }
  ],

  motivational: [
    { title: "Motivation 1 🔥", file: "/music/motivation1.mp3" }
  ]
};

export default function Playlist() {
  const { type } = useParams();
  const navigate = useNavigate();
  const songs = songsData[type] || [];
  const [currentSong, setCurrentSong] = useState(songs[0]);

  return (
    <div style={styles.container}>
      <div className="card" style={styles.card}>
        <h1 style={{ textTransform: "capitalize" }}>
          {type} Songs 🎶
        </h1>

        {currentSong && (
          <>
            <audio
              controls
              autoPlay
              src={currentSong.file}
              style={{ width: "100%", marginTop: 10 }}
            />
            <p style={{ marginTop: 10 }}>
              Now Playing: <b>{currentSong.title}</b>
            </p>
          </>
        )}

        <div style={{ marginTop: 20 }}>
          {songs.map((song, i) => (
            <div
              key={i}
              className="songItem"
              onClick={() => setCurrentSong(song)}
            >
              ▶ {song.title}
            </div>
          ))}
        </div>

        <button className="v-btn" onClick={() => navigate(-1)}>
          Back 💖
        </button>
      </div>

      <style>{`
        .songItem{
          padding:12px;
          margin:8px 0;
          background:rgba(255,255,255,0.2);
          border-radius:15px;
          cursor:pointer;
          transition:0.3s;
        }
        .songItem:hover{
          background:#fff;
          color:#ff3d6e;
          transform:translateX(8px);
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#ff758f,#ff7eb3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff"
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    padding: 30,
    borderRadius: 30,
    width: "90%",
    maxWidth: 420,
    textAlign: "center"
  }
};
