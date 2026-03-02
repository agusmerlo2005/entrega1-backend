import fs from 'fs';

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        if (fs.existsSync(this.path)) {
            const data = await fs.promises.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        }
        return [];
    }

    async addProduct(product) {
        const products = await this.getProducts();
        const newProduct = {
            id: Date.now().toString(),
            ...product,
            status: true
        };
        products.push(newProduct);
        await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2));
        return newProduct;
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        await fs.promises.writeFile(this.path, JSON.stringify(filtered, null, 2));
        return true;
    }
}