import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import BubbleExemple from "./BubbleExemple";
import BarExemple from "./BarExemple";
import PieExemple from "./PieExemple";
import GeoExemple from "./GeoExemple";
import AreaExemple from "./AreaExemple";
import JaugeExemple from "./JaugeExemple";
import { DispersionExemple } from "./DispersionExemple";
import { LineaireExemple } from "./LineaireExemple";

function App() {
  return (
    <Router>
      <div className="App" style={{ textAlign: "center", padding: "20px" }}>
        <h1>Mes Graphiques Google Charts</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/bubble" style={{ margin: "0 10px" }}>
            Diagramme en bulles
          </Link>{" "}
          |
          <Link to="/bar" style={{ margin: "0 10px" }}>
            Diagramme en barres
          </Link>{" "}
          |
          <Link to="/pie" style={{ margin: "0 10px" }}>
            Diagramme circulaire
          </Link>{" "}
          |
          <Link to="/geo" style={{ margin: "0 10px" }}>
            Diagramme géographique
          </Link>{" "}
          |
          <Link to="/area" style={{ margin: "0 10px" }}>
            Diagramme en zone
          </Link>{" "}
          |
          <Link to="/jauge" style={{ margin: "0 10px" }}>
            Diagramme en jauge
          </Link>{" "}
          |
          <Link to="/dispersion" style={{ margin: "0 10px" }}>
            Diagramme de dispersion
          </Link>{" "}
          |
          <Link to="/lineaire" style={{ margin: "0 10px" }}>
            Diagramme linéaire
          </Link>
        </nav>

        <Routes>
          <Route path="/bubble" element={<BubbleExemple />} />
          <Route path="/bar" element={<BarExemple />} />
          <Route path="/pie" element={<PieExemple />} />
          <Route path="/geo" element={<GeoExemple />} />
          <Route path="/area" element={<AreaExemple />} />
          <Route path="/jauge" element={<JaugeExemple />} />
          <Route path="/dispersion" element={<DispersionExemple />} />
          <Route path="/lineaire" element={<LineaireExemple />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
