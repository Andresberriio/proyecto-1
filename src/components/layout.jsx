import Sidebar from "./Sidebar";
import Header from "./Header";
import { Container } from "react-bootstrap";

export default function Layout({ children }) {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Header />
        <Container className="p-4">
          {children}
        </Container>
      </div>
    </div>
  );
}


