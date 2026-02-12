export default function ThankYou() {
  return (
    <div style={styles.container}>
      <style>{`
        @keyframes glowFade {
          0% {
            opacity: 0.4;
            text-shadow: 0 0 5px rgba(255,255,255,0.3);
          }
          50% {
            opacity: 1;
            text-shadow: 0 0 20px rgba(255,255,255,0.9);
          }
          100% {
            opacity: 0.4;
            text-shadow: 0 0 5px rgba(255,255,255,0.3);
          }
        }

        @keyframes cardFloat {
          0% {
            transform: scale(0.95) translateY(0);
          }
          50% {
            transform: scale(1) translateY(-12px);
          }
          100% {
            transform: scale(0.95) translateY(0);
          }
        }
      `}</style>

      <div style={styles.card}>
        <h1 style={styles.title}>Thank You 💖</h1>
        <p>You are truly special ❤️</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#ff758c",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px 60px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    backdropFilter: "blur(10px)",
    animation: "cardFloat 3s ease-in-out infinite"
  },

  title: {
    animation: "glowFade 2.5s ease-in-out infinite",
    fontSize: "2.5rem"
  }
};
