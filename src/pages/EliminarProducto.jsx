
import React, { useState } from 'react';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';
import ProductoService from '../services/ProductoService';
import '../styles/CustomStyles.css'; 

function EliminarProducto() {
    const [productoId, setProductoId] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        setMensaje('');
        setError('');

        if (!productoId) {
            setError('Por favor, ingresa el ID de un producto.');
            return;
        }

        if (window.confirm(`¿Estás seguro de que deseas eliminar el producto con ID: ${productoId}?`)) {
            ProductoService.eliminarProducto(productoId)
                .then(() => {
                    setMensaje(`Producto con ID: ${productoId} ha sido eliminado con éxito.`);
                    setProductoId('');
                })
                .catch(err => {
                    if (err.response && err.response.status === 404) {
                        setError(`No se encontró ningún producto con el ID: ${productoId}.`);
                    } else {
                        setError('Ocurrió un error al eliminar el producto.');
                    }
                });
        }
    };

    return (
        <div className="page-container">
            <h1>Eliminar producto</h1>
            <p>Ingresa el ID del producto que deseas eliminar de la base de datos.</p>

            {mensaje && <Alert variant="success">{mensaje}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <InputGroup className="mb-3">
                    <Form.Control
                        placeholder="Id del producto a eliminar"
                        aria-label="Id del producto a eliminar"
                        value={productoId}
                        onChange={(e) => setProductoId(e.target.value)}
                    />
                    <Button variant="danger" type="submit">
                        Eliminar
                    </Button>
                </InputGroup>
            </Form>
        </div>
    );
}

export default EliminarProducto;