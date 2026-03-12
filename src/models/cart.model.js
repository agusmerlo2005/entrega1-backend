import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'products' // Referencia al modelo de arriba
            },
            quantity: { type: Number, default: 1 }
        }
    ]
});

// Middleware para que siempre haga populate al buscar un carrito
cartSchema.pre('findOne', function() {
    this.populate('products.product');
});

const cartModel = mongoose.model('carts', cartSchema);
export default cartModel;