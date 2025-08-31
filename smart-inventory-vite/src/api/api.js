import axios from 'axios';


const API = axios.create({ baseURL: 'http://localhost:5000' });

export const loginUser = (email, password) => API.get(`/users?email=${email}&password=${password}`);
export const getProducts = () => API.get('/products');
export const addProduct = (newProduct) => API.post('/products', newProduct);
export const updateProduct = (id, updatedProduct) => API.put(`/products/${id}`, updatedProduct);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const getSales = () => API.get('/sales');
export const addSale = (newSale) => API.post('/sales', newSale);
