import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PredictorPage from "./pages/PredictorPage";
import SimulatorPage from "./pages/SimulatorPage";
import ModelInfoPage from "./pages/ModelInfoPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} toggleTheme={toggleTheme} />
      <main className="container" style={{ flex: 1, paddingTop: "2rem" }}>
        {activeTab === "home" && <HomePage onNavigate={setActiveTab} />}
        {activeTab === "predictor" && <PredictorPage />}
        {activeTab === "simulator" && <SimulatorPage />}
        {activeTab === "model" && <ModelInfoPage />}
        {activeTab === "about" && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}
