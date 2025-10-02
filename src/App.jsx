// proyecto-1/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AgregarProducto from './pages/AgregarProducto';
import ModificarProducto from './pages/ModificarProducto';
import EliminarProducto from './pages/EliminarProducto';
import ListarProductos from './pages/ListarProductos';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        
        {/* La barra lateral ahora está fija */}
        <Sidebar />

        {/* El contenido principal ahora tiene un margen a la izquierda */}
        <main style={{ marginLeft: '250px', padding: '20px 40px', flex: '1' }}>
          <Routes>
            <Route path="/agregar-producto" element={<AgregarProducto />} />
            <Route path="/modificar-producto" element={<ModificarProducto />} />
            <Route path="/eliminar-producto" element={<EliminarProducto />} />
            <Route path="/listar-productos" element={<ListarProductos />} />
            <Route path="*" element={<Navigate to="/listar-productos" />} />
          </Routes>
        </main>
        
      </div>
    </Router>
  );
}

export default App;



