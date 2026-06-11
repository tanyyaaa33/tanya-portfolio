import { BrowserRouter, Routes, Route } from "react-router-dom";
import PortfolioPage from "./pages/PortfolioPage";
import GulmoharCafe from "./pages/GulmoharCafe";
import EliteAcademy from "./pages/EliteAcademy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/gulmohar-cafe" element={<GulmoharCafe />} />
        <Route path="/elite-academy" element={<EliteAcademy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
