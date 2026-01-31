import { Router } from 'express';
import fs from 'fs';

const router = Router();
const path = './src/data/products.json';

// Función para leer productos
const readProducts = async () => {
    const data = await fs.promises.readFile(path, 'utf-8');
    return JSON.parse(data);
};

// GET: Ver productos
router.get('/', async (req, res) => {
    const products = await readProducts();
    res.json(products);
});

// POST: Crear producto
router.post('/', async (req, res) => {
    const { title, description, code, price, status = true, stock, category, thumbnails = [] } = req.body;
    const products = await readProducts();
    
    const newProduct = {
        id: (products.length + 1).toString(), // ID simple
        title, description, code, price, status, stock, category, thumbnails
    };

    products.push(newProduct);
    await fs.promises.writeFile(path, JSON.stringify(products, null, 2));
    res.send({ status: "success", message: "Producto creado" });
});

export default router;