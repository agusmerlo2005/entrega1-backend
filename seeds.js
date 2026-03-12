import mongoose from 'mongoose';
import productModel from './src/models/product.model.js';


const MONGO_URL = "mongodb+srv://agusmerlo2005_db_user:qjFSDJu4UArPu9cY@coderhouse.7jyhhxg.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Coderhouse";

const products = [
    { title: "Teclado Mecánico", description: "RGB Switch Blue", price: 5000, code: "P01", stock: 10, category: "perifericos" },
    { title: "Mouse Gamer", description: "12000 DPI", price: 3500, code: "P02", stock: 15, category: "perifericos" },
    { title: "Monitor 24'", description: "144Hz Full HD", price: 45000, code: "P03", stock: 5, category: "monitores" },
    { title: "Auriculares", description: "7.1 Surround", price: 8000, code: "P04", stock: 20, category: "audio" },
    { title: "Webcam", description: "1080p 60fps", price: 12000, code: "P05", stock: 8, category: "video" },
    { title: "Gabinete", description: "Vidrio Templado", price: 15000, code: "P06", stock: 12, category: "componentes" },
    { title: "Placa de Video", description: "RTX 3060", price: 250000, code: "P07", stock: 3, category: "componentes" },
    { title: "Memoria RAM", description: "16GB DDR4", price: 18000, code: "P08", stock: 25, category: "componentes" },
    { title: "Procesador", description: "i7 12va Gen", price: 180000, code: "P09", stock: 6, category: "componentes" },
    { title: "Fuente 750W", description: "80 Plus Gold", price: 22000, code: "P10", stock: 10, category: "componentes" },
    { title: "SSD 1TB", description: "NVMe M.2", price: 14000, code: "P11", stock: 30, category: "componentes" },
    { title: "Pad Mouse", description: "XL 90x40cm", price: 3000, code: "P12", stock: 50, category: "perifericos" }
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        await productModel.deleteMany({}); // Limpia la base antes de cargar
        await productModel.insertMany(products);
        console.log("✅ ¡Productos de prueba cargados con éxito!");
        process.exit();
    } catch (err) {
        console.error("❌ Error cargando datos:", err);
        process.exit(1);
    }
};

seedDB();