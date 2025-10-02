import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

const ProductoService = {

    listarProductos: () => {
        return axios.get(`${API_URL}/productos`);
    },

    obtenerProducto: (id) => {
        return axios.get(`${API_URL}/productos/${id}`);
    },


    crearProducto: (productoData) => {
        return axios.post(`${API_URL}/productos`, productoData);
    },

    actualizarProducto: (id, productoData) => {
        return axios.put(`${API_URL}/productos/${id}`, productoData);
    },

    eliminarProducto: (id) => {
        return axios.delete(`${API_URL}/productos/${id}`);
    }
};

export default ProductoService;