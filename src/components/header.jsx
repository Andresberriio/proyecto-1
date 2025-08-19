import { Navbar, Container } from "react-bootstrap";

export default function Header() {
  return (
    <Navbar bg="light" className="shadow-sm">
      <Container fluid>
        <Navbar.Brand>📊 Dashboard</Navbar.Brand>
        <div className="ms-auto">
          <span className="fw-bold text-primary">Usuario</span>
        </div>
      </Container>
    </Navbar>
  );
}

