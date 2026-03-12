import { Router } from 'express';
import productModel from '../models/product.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        // 1. Capturamos los query params con los valores por defecto de la consigna
        let { limit = 10, page = 1, sort, query } = req.query;
        
        // 2. Armamos el filtro (query)
        // Si mandan ?query=fruta, busca por categoría. Si no, busca todos.
        const filter = query ? { category: query } : {};
        
        // 3. Opciones de paginación y ordenamiento
        const options = {
            limit: parseInt(limit),
            page: parseInt(page),
            lean: true, // Para que devuelva objetos JS puros para Handlebars
            sort: sort ? { price: sort === 'asc' ? 1 : -1 } : {}
        };

        // 4. Ejecutamos la paginación profesional
        const result = await productModel.paginate(filter, options);

        // 5. Armamos la respuesta exacta que pide la entrega
        res.send({
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null,
            nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null
        });

    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// Agregamos también el POST para poder cargar productos a la base
router.post('/', async (req, res) => {
    try {
        const newProduct = req.body;
        const result = await productModel.create(newProduct);
        res.send({ status: 'success', payload: result });
    } catch (error) {
        res.status(400).send({ status: 'error', message: "Error al crear producto (verificá campos obligatorios)" });
    }
});

export default router;