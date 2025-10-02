
import React, { useState } from 'react';
import { Form, Button, Row, Col, InputGroup, Alert, Spinner } from 'react-bootstrap';
import ProductoService from '../services/ProductoService';
import '../styles/CustomStyles.css';

function ModificarProducto() {
    const [productoId, setProductoId] = useState('');
    const [productoEncontrado, setProductoEncontrado] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const handleBuscar = () => {
        if (!productoId) {
            setError('Por favor, ingresa un ID para buscar.');
            return;
        }
        setCargando(true);
        setError('');
        setMensaje('');
        setProductoEncontrado(null);

        ProductoService.obtenerProducto(productoId)
            .then(response => {
                setProductoEncontrado(response.data);
            })
            .catch(err => {
                setError(`No se encontró un producto con el ID ${productoId}.`);
                console.error("Error al buscar:", err);
            })
            .finally(() => {
                setCargando(false);
            });
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setProductoEncontrado({
            ...productoEncontrado,
            [name]: type === 'switch' ? checked : value
        });
    };

    const handleGuardar = (e) => {
        e.preventDefault();
        
        const productoParaActualizar = {
            ...productoEncontrado,
            precio: parseFloat(productoEncontrado.precio),
            disponible: Boolean(productoEncontrado.disponible)
        };

        ProductoService.actualizarProducto(productoId, productoParaActualizar)
            .then(() => {
                setMensaje('¡Producto actualizado con éxito!');
                setError('');
            })
            .catch(err => {
                setError('Error al actualizar el producto.');
                console.error("Error al guardar:", err);
            });
    };
    
    return (
        <div className="container-fluid mt-4">
            <h1>Modificar producto</h1>
            <p>Busca un producto por su ID para editar sus datos.</p>

            {mensaje && <Alert variant="success">{mensaje}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <InputGroup className="mb-4">
                <Form.Control 
                    type="number" 
                    placeholder="ID del producto a buscar"
                    value={productoId}
                    onChange={(e) => setProductoId(e.target.value)}
                />
                <Button variant="primary" onClick={handleBuscar} disabled={cargando}>
                    {cargando ? <Spinner as="span" animation="border" size="sm" /> : 'Buscar'}
                </Button>
            </InputGroup>

            {productoEncontrado && (
                <>
                    <hr />
                    <h3>Editando Producto: {productoEncontrado.nombre}</h3>
                    <Form onSubmit={handleGuardar}>
                        <Row className="mb-3">
                            <Form.Group as={Col} controlId="formNombre">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control 
                                    type="text"
                                    name="nombre"
                                    value={productoEncontrado.nombre}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group as={Col} controlId="formPrecio">
                                <Form.Label>Precio</Form.Label>
                                <Form.Control 
                                    type="number"
                                    name="precio"
                                    value={productoEncontrado.precio}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Row>

                        <Form.Group className="mb-3" controlId="formDisponible">
                            <Form.Check 
                                type="switch"
                                label="Disponible"
                                name="disponible"
                                checked={productoEncontrado.disponible}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formDescripcion">
                            <Form.Label>Descripción</Form.Label>
                            <Form.Control 
                                as="textarea"
                                rows={3}
                                name="descripcion"
                                value={productoEncontrado.descripcion || ''}
                                onChange={handleChange}
                            />
                        </Form.Group>
                        
                        <Button variant="success" type="submit" className="me-2">
                            Guardar Cambios
                        </Button>
                    </Form>
                </>
            )}
        </div>
    );
}

export default ModificarProducto;