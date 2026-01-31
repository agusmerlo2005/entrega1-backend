import { Router } from 'express';
import fs from 'fs';

const router = Router();
const path = './src/data/carts.json';

// POST: Crear nuevo carrito
router.post('/', async (req, res) => {
    const carts = JSON.parse(await fs.promises.readFile(path, 'utf-8'));
    const newCart = { id: (carts.length + 1).toString(), products: [] };
    carts.push(newCart);
    await fs.promises.writeFile(path, JSON.stringify(carts, null, 2));
    res.send({ status: "success", cart: newCart });
});

// POST: Agregar producto al carrito
router.post('/:cid/product/:pid', async (req, res) => {
    const { cid, pid } = req.params;
    const carts = JSON.parse(await fs.promises.readFile(path, 'utf-8'));
    const cart = carts.find(c => c.id === cid);

    if (cart) {
        const productInCart = cart.products.find(p => p.product === pid);
        if (productInCart) {
            productInCart.quantity++;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }
        await fs.promises.writeFile(path, JSON.stringify(carts, null, 2));
        res.send("Producto agregado");
    } else {
        res.status(404).send("Carrito no encontrado");
    }
});

// GET: Ver un carrito específico por su ID
router.get('/:cid', async (req, res) => {
    const { cid } = req.params;
    const carts = JSON.parse(await fs.promises.readFile(path, 'utf-8'));
    const cart = carts.find(c => c.id === cid);

    if (cart) {
        res.json(cart);
    } else {
        res.status(404).send("Carrito no encontrado");
    }
});

export default router;