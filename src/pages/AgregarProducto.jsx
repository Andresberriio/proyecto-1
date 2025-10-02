
import React, { useState } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import ProductoService from '../services/ProductoService';
import '../styles/CustomStyles.css';

function AgregarProducto() {
    const [formData, setFormData] = useState({
        nombre: '',
        precio: '',
        disponible: false, 
        descripcion: ''
    });

    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' || type === 'switch' ? checked : value
        });
    };

    const limpiarFormulario = () => {
        setFormData({
            nombre: '',
            precio: '',
            disponible: false,
            descripcion: ''
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMensaje('');
        setError('');

        if (!formData.nombre || !formData.precio) {
            setError('El nombre y el precio son campos obligatorios.');
            return;
        }

        const productoParaEnviar = {
            ...formData,
            precio: parseFloat(formData.precio), 
            disponible: Boolean(formData.disponible) 
        };

        ProductoService.crearProducto(productoParaEnviar)
            .then(response => {
                setMensaje(`Producto "${response.data.nombre}" creado con éxito.`);
                limpiarFormulario(); 
            })
            .catch(err => {
                setError('Error al crear el producto. Inténtalo de nuevo.');
                console.error("Error al crear:", err);
            });
    };

    return (
        <div className="container-fluid mt-4">
            <h1>Agregar producto</h1>
            <p>Página para crear productos</p>
            
            {mensaje && <Alert variant="success">{mensaje}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Row className="mb-3">
                    <Form.Group as={Col} controlId="formNombre">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control 
                            type="text" 
                            placeholder="Ej: Teclado"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            required 
                        />
                    </Form.Group>

                    <Form.Group as={Col} controlId="formPrecio">
                        <Form.Label>Precio</Form.Label>
                        <Form.Control 
                            type="number" 
                            placeholder="0"
                            name="precio"
                            value={formData.precio}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                </Row>

                <Form.Group className="mb-3" controlId="formDisponible">
                    <Form.Check 
                        type="switch" 
                        label="Disponible"
                        name="disponible"
                        checked={formData.disponible}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formDescripcion">
                    <Form.Label>Descripción</Form.Label>
                    <Form.Control 
                        as="textarea" 
                        rows={3} 
                        placeholder="Opcional"
                        name="descripcion"
                        value={formData.descripcion}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Button variant="primary" type="submit" className="me-2">
                    Agregar
                </Button>
                <Button variant="secondary" type="button" onClick={limpiarFormulario}>
                    Limpiar
                </Button>
            </Form>
        </div>
    );
}

export default AgregarProducto;