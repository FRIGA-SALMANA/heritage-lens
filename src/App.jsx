
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Scan from "./pages/Scan";
import HeritageDetail from "./pages/HeritageDetail";
import Passport from "./pages/Passport";
import HeritageMap from "./pages/Map";
import AddHeritage from "./pages/AddHeritage";
import Community from "./pages/Community";
import AIChat from "./pages/AIChat";
import Quiz from "./pages/Quiz";
import ThreeD from "./pages/ThreeD";
import ThenNow from "./pages/ThenNow";
import UploadPhoto from "./pages/UploadPhoto";
import UploadVideo from "./pages/UploadVideo";
import UploadAudio from "./pages/UploadAudio";
import Verification from "./pages/Verification";
import Offline from "./pages/Offline";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/heritage/:id" element={<HeritageDetail />} />
        <Route path="/passport" element={<Passport />} />
        <Route path="/map" element={<HeritageMap />} />
        <Route path="/community" element={<Community />} />
        <Route path="/ai-chat" element={<AIChat />} />

<Route path="/quiz" element={<Quiz />} />

<Route path="/3d" element={<ThreeD />} />

<Route path="/then-now" element={<ThenNow />} />

<Route path="/add-heritage" element={<AddHeritage />} />

<Route path="/upload-photo" element={<UploadPhoto />} />

<Route path="/upload-video" element={<UploadVideo />} />

<Route path="/upload-audio" element={<UploadAudio />} />

<Route path="/verification" element={<Verification />} />

<Route path="/offline" element={<Offline />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;