// proyecto-1/src/components/Sidebar.jsx

import React from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

// Creamos un archivo CSS dedicado para la barra lateral
import './Sidebar.css'; 

function Sidebar() {
    return (
        // Usamos una clase CSS en lugar de estilos en línea
        <div className="sidebar-container">
            <h3 className="sidebar-title">MI Panel</h3>
            <hr />
            <Nav variant="pills" defaultActiveKey="/listar-productos" className="flex-column">
                <LinkContainer to="/agregar-producto">
                    <Nav.Link>Agregar producto</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/modificar-producto">
                    <Nav.Link>Modificar producto</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/eliminar-producto">
                    <Nav.Link>Eliminar producto</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/listar-productos">
                    <Nav.Link>Listar productos</Nav.Link>
                </LinkContainer>
            </Nav>
        </div>
    );
}

export default Sidebar;



