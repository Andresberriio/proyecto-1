import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

// Tus páginas
import Calculadora from "./pages/Calculadora";
import Estudiantes from "./pages/Estudiantes";
import Tareas from "./pages/Tareas";
import Divisas from "./pages/Divisas";
import Clima from "./pages/Clima";


export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="calculadora" element={<Calculadora />} />
        <Route path="estudiantes" element={<Estudiantes />} />
        <Route path="tareas" element={<Tareas />} />
        <Route path="divisas" element={<Divisas />} />
        <Route path="clima" element={<Clima />} />
      </Routes>
    </Layout>
  );
}





