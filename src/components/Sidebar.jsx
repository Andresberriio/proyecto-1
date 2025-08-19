import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "220px", minHeight: "100vh" }}>
      <h5 className="mb-4">📑 Menú</h5>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/calculadora" className="text-white">🧮 Calculadora</Nav.Link>
        <Nav.Link as={Link} to="/estudiantes" className="text-white">👨‍🎓 Estudiantes</Nav.Link>
        <Nav.Link as={Link} to="/tareas" className="text-white">📝 Tareas</Nav.Link>
        <Nav.Link as={Link} to="/divisas" className="text-white">💱 Divisas</Nav.Link>
        <Nav.Link as={Link} to="/clima" className="text-white">🌤 Clima</Nav.Link>
      </Nav>
    </div>
  );
}



