import { Router } from 'express';
import productModel from '../models/product.model.js';
import cartModel from '../models/cart.model.js';

const router = Router();

// Vista de todos los productos con paginación
router.get('/products', async (req, res) => {
    try {
        const { page = 1, limit = 10, sort, query } = req.query;
        
        const filter = query ? { category: query } : {};
        const options = {
            page: parseInt(page),
            limit: parseInt(limit),
            lean: true,
            sort: sort ? { price: sort === 'asc' ? 1 : -1 } : {}
        };

        const result = await productModel.paginate(filter, options);

        // Armamos los links para los botones de "Anterior" y "Siguiente"
        result.prevLink = result.hasPrevPage ? `/products?page=${result.prevPage}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null;
        result.nextLink = result.hasNextPage ? `/products?page=${result.nextPage}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null;

        res.render('index', { 
            products: result.docs, 
            pagination: result 
        });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});

// Vista de un carrito específico
router.get('/carts/:cid', async (req, res) => {
    try {
        const cart = await cartModel.findById(req.params.cid).lean();
        res.render('cart', { cart });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});

export default router;