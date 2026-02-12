import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const style = document.createElement("style");
style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Poppins,sans-serif;
}

@keyframes float{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-12px)}
}

@keyframes heartFloat{
  from{transform:translateY(0);opacity:1}
  to{transform:translateY(-120vh);opacity:0}
}

.heart{
    position:absolute;
    bottom:12px;
    right:12px;
    font-size:34px;
    opacity:0;
    z-index:5;
    transition:0.3s ease;
    text-shadow:0 0 10px rgba(0,0,0,0.7);
    pointer-events:none;
  }
  
  
  /* ===== VALENTINE BUTTONS ===== */
.v-btn{
  margin: 8px;
  padding: 12px 28px;
  border-radius: 30px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  color: #ff3d6e;
  background: #fff;
  transition: all 0.35s ease;
  box-shadow: 0 8px 25px rgba(255, 61, 110, 0.35);
}

.v-btn:hover{
  transform: translateY(-6px) scale(1.08);
  background: #ff3d6e;
  color: #fff;
  box-shadow: 0 15px 40px rgba(255, 61, 110, 0.6);
}

.v-btn:active{
  transform: scale(0.95);
  box-shadow: 0 5px 15px rgba(255,61,110,0.4);
}
.v-btn:hover::after{
    content:"💖";
    position:absolute;
    top:-10px;
    right:-10px;
    animation: pop 0.6s ease;
  }
`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
