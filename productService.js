const { products, getNextId } = require('./data');

class ProductService {
    #validate(name, price) {
        if (!name || name.trim() === '') throw new Error('Name cannot be empty');
        if (price === undefined || price < 0) throw new Error('Price must be positive');
    }

    addProduct(name, price) {
        try {
            this.#validate(name, price);
            const product = { id: getNextId(), name, price };
            products.push(product);
            console.log(`[INFO] Product added: ${name}`);
            return product;
        } catch (e) {
            console.error(`[ERROR] ${e.message}`);
            throw e;
        } finally {
            console.log(`[INFO] addProduct complete`);
        }
    }

    getAllProducts() {
        console.log(`[INFO] Fetching all products`);
        return products;
    }

    getProductById(id) {
        const product = products.find(p => p.id === id);
        if (!product) console.warn(`[WARN] Product ${id} not found`);
        return product;
    }

    updateProduct(id, name, price) {
        try {
            this.#validate(name, price);
            const product = this.getProductById(id);
            if (!product) return null;
            product.name = name;
            product.price = price;
            console.log(`[INFO] Product ${id} updated`);
            return product;
        } catch (e) {
            console.error(`[ERROR] ${e.message}`);
            throw e;
        } finally {
            console.log(`[INFO] updateProduct complete`);
        }
    }

    deleteProduct(id) {
        const index = products.findIndex(p => p.id === id);
        if (index === -1) {
            console.warn(`[WARN] Product ${id} not found`);
            return false;
        }
        products.splice(index, 1);
        console.log(`[INFO] Product ${id} deleted`);
        return true;
    }
}

module.exports = new ProductService();