import { GraduationCap, Sun, Moon, BrainCircuit, Calculator, Home, BarChart3, Users } from "lucide-react";

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme }) {
  const items = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "predictor", label: "Predictor IA", icon: BrainCircuit },
    { id: "simulator", label: "Simulador Notas", icon: Calculator },
    { id: "model", label: "Modelo ML", icon: BarChart3 },
    { id: "about", label: "Acerca de", icon: Users },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand" onClick={() => setActiveTab("home")}>
          <GraduationCap size={28} />
          <span>Education</span>
        </div>
        <nav className="nav-links" aria-label="Navegación principal">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-btn ${activeTab === item.id ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <button className="btn btn-outline" onClick={toggleTheme} aria-label="Cambiar tema">
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
