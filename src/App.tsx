import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Personas from "@/pages/Personas";
import Studio from "@/pages/Studio";
import Dashboard from "@/pages/Dashboard";
import Manifesto from "@/pages/Manifesto";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personas" element={<Personas />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manifesto" element={<Manifesto />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
