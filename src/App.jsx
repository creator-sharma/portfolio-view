import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import AdminDashboardDemo from "./sample/AdminDashboardDemo";
import TaskManagerDemo from "./sample/TaskManagerDemo";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/sample/admin-dashboard"
            element={<AdminDashboardDemo />}
          />
          <Route path="/sample/task-manager" element={<TaskManagerDemo />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

