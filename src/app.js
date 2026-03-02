import express from 'express';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import productsRouter from './routes/products.router.js';
import viewsRouter from './routes/views.router.js'; // Ruta nueva para las vistas
import ProductManager from './managers/ProductManager.js';

const app = express();
const PORT = 8080;
const manager = new ProductManager('./src/data/products.json');

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

app.use(express.json());
app.use(express.static('./src/public')); // Carpeta para el JS del cliente

// Rutas
app.use('/api/products', productsRouter);
app.use('/', viewsRouter);

const httpServer = app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));

// Configuración de Socket.io (Websockets)
const io = new Server(httpServer);

io.on('connection', async (socket) => {
    console.log("Nuevo cliente conectado");
    
    // Enviamos los productos apenas se conecta
    const products = await manager.getProducts();
    socket.emit('updateProducts', products);

    // Escuchamos cuando el cliente agrega un producto desde el formulario de sockets
    socket.on('newProduct', async (prod) => {
        await manager.addProduct(prod);
        const updatedProducts = await manager.getProducts();
        io.emit('updateProducts', updatedProducts); // Avisa a TODOS los clientes
    });

    socket.on('deleteProduct', async (id) => {
        await manager.deleteProduct(id);
        const updatedProducts = await manager.getProducts();
        io.emit('updateProducts', updatedProducts);
    });
});