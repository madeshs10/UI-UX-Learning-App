import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Lesson from "./pages/Lesson";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lesson/:id" element={<Lesson />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}