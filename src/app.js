import express from 'express';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import mongoose from 'mongoose'; // Nuevo: Importamos mongoose
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js'; // Importante para los nuevos endpoints de carritos
import viewsRouter from './routes/views.router.js';
import productModel from './models/product.model.js'; // Traemos el modelo para los sockets

const app = express();
const PORT = 8080;

// ----- CONEXIÓN A MONGODB -----

const MONGO_URL = "mongodb+srv://agusmerlo2005_db_user:qjFSDJu4UArPu9cY@coderhouse.7jyhhxg.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Coderhouse";

mongoose.connect(MONGO_URL)
    .then(() => console.log("✅ Conectado con éxito a MongoDB"))
    .catch(error => console.error("❌ Error al conectar a MongoDB:", error));

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Para manejar datos de formularios
app.use(express.static('./src/public'));

// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter); // Registramos la ruta de carritos
app.use('/', viewsRouter);

const httpServer = app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));

// ----- CONFIGURACIÓN DE SOCKET.IO -----
const io = new Server(httpServer);

io.on('connection', async (socket) => {
    console.log("🤝 Nuevo cliente conectado");
    
    // Enviamos los productos desde la base de datos
    const products = await productModel.find().lean();
    socket.emit('updateProducts', products);

    // Escuchamos cuando el cliente agrega un producto
    socket.on('newProduct', async (prod) => {
        try {
            await productModel.create(prod); // Creamos en MongoDB
            const updatedProducts = await productModel.find().lean();
            io.emit('updateProducts', updatedProducts);
        } catch (error) {
            console.log("Error al agregar producto por socket:", error);
        }
    });

    // Escuchamos cuando el cliente elimina un producto
    socket.on('deleteProduct', async (id) => {
        try {
            await productModel.findByIdAndDelete(id); // Borramos en MongoDB
            const updatedProducts = await productModel.find().lean();
            io.emit('updateProducts', updatedProducts);
        } catch (error) {
            console.log("Error al eliminar producto por socket:", error);
        }
    });
});