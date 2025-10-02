// proyecto-1/src/pages/ListarProductos.jsx

import React, { useState, useEffect } from 'react';
import { Table, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { FaPencilAlt, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import ProductoService from '../services/ProductoService';
import '../styles/CustomStyles.css'; // Importamos los nuevos estilos

const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0
    }).format(value);
};

function ListarProductos() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const navigate = useNavigate();

    const cargarProductos = () => {
        setCargando(true);
        setError(null);
        ProductoService.listarProductos()
            .then(response => {
                setProductos(response.data);
            })
            .catch(err => {
                setError("Error al cargar los productos.");
            })
            .finally(() => {
                setCargando(false);
            });
    };
    
    useEffect(() => {
        cargarProductos();
    }, []);

    const handleEliminar = (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            ProductoService.eliminarProducto(id)
                .then(() => {
                    setMensaje('Producto eliminado con éxito.');
                    cargarProductos();
                })
                .catch(err => {
                    setError('Error al eliminar el producto.');
                });
        }
    };

    const handleModificar = (id) => {
        navigate(`/modificar-producto?id=${id}`);
    };

    if (cargando) {
        return <div className="text-center mt-5"><Spinner animation="border" /></div>;
    }

    return (
        <div className="page-container">
            <h1>Listado de Productos</h1>
            <p>Aquí se muestran los productos desde la base de datos.</p>

            {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}
            {mensaje && <Alert variant="success" onClose={() => setMensaje('')} dismissible>{mensaje}</Alert>}
            
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Disponible</th>
                        <th className="text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto) => (
                        <tr key={producto.id}>
                            <td>{producto.id}</td>
                            <td>{producto.nombre}</td>
                            <td>{formatCurrency(producto.precio)}</td>
                            <td>
                                {producto.disponible ? <Badge bg="success">Sí</Badge> : <Badge bg="danger">No</Badge>}
                            </td>
                            <td className="text-center">
                                <Button variant="primary" size="sm" className="me-2" onClick={() => handleModificar(producto.id)}>
                                    <FaPencilAlt />
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => handleEliminar(producto.id)}>
                                    <FaTrash />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}

export default ListarProductos;