import { Router } from 'express';
import cartModel from '../models/cart.model.js';

const router = Router();

// 1. GET /:cid - Traer un carrito con todos sus productos completos (POPULATE)
router.get('/:cid', async (req, res) => {
    try {
        const cart = await cartModel.findById(req.params.cid).lean();
        if (!cart) return res.status(404).send({ status: "error", message: "Carrito no encontrado" });
        
        // Gracias al middleware .pre('findOne') que pusimos en el modelo, 
        // los productos ya vienen desglosados (populate).
        res.send({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// 2. DELETE api/carts/:cid/products/:pid - Eliminar un producto seleccionado del carrito
router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await cartModel.findById(cid);
        
        // Filtramos para sacar el producto específico
        cart.products = cart.products.filter(p => p.product.toString() !== pid);
        
        await cart.save();
        res.send({ status: 'success', message: "Producto eliminado del carrito" });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// 3. PUT api/carts/:cid - Actualizar el carrito con un arreglo de productos
router.put('/:cid', async (req, res) => {
    try {
        const cart = await cartModel.findByIdAndUpdate(
            req.params.cid, 
            { products: req.body }, 
            { new: true }
        );
        res.send({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// 4. PUT api/carts/:cid/products/:pid - Actualizar SÓLO la cantidad del producto
router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body;
        
        const cart = await cartModel.findById(cid);
        const productIndex = cart.products.findIndex(p => p.product.toString() === pid);
        
        if (productIndex !== -1) {
            cart.products[productIndex].quantity = quantity;
            await cart.save();
            res.send({ status: 'success', message: "Cantidad actualizada" });
        } else {
            res.status(404).send({ status: "error", message: "Producto no encontrado en el carrito" });
        }
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// 5. DELETE api/carts/:cid - Eliminar todos los productos del carrito (vaciarlo)
router.delete('/:cid', async (req, res) => {
    try {
        const cart = await cartModel.findById(cid);
        cart.products = []; // Vaciamos el array
        await cart.save();
        res.send({ status: 'success', message: "Carrito vaciado correctamente" });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

export default router;