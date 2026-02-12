import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DayPage from "./pages/DayPage";
import ThankYou from "./pages/ThankYou";
import Music from "./pages/Music";
import Playlist from "./pages/Playlist";
import Gallery from "./pages/Gallery";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/day/:id" element={<DayPage />} />
        <Route path="/music" element={<Music />} />
        <Route path="/music/:type" element={<Playlist />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}
