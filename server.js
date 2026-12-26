const express = require('express');
const { randomUUID } = require('crypto');
const app = express();
const PORT = 3000

// Middleware
app.use(express.json());

// In-memory storage 
let products = [];

// 1. CREATE PRODUCT
app.post('/products', (req, res) => {
    const { name, price , description } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        price === undefined ||
        price === null
    ) {
        return res.status(400).json({
            message: "Product name and price are required"
        });
    }
if (typeof price !== "number" || !Number.isFinite (price) || price < 0) {
    return res.status(400).json({ 
        message: "Price must be a valid non-negative number"
    });
}
const newProduct = {
    id: randomUUID(),
    name: name.trim(),
    price,
    description: description || ""
};
products.push(newProduct);

return res.status(201).json({
    message: "Product created successfully",
    product: newProduct
});
});

// 2. GET ALL PRODUCTS
app.get("/products", (req, res) => {
    return res.status(200).json({
        message: "Products retrieved successfully",
        products: products
    });
});

// 3. GET PRODUCT BY ID
app.get("/products/:id", (req, res) => {
    const product = products.find(
        item => item.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    return res.status(200).json({
        message: "Product retrieved successfully",
        product: product
    });
});

// 4. UPDATE PRODUCT BY ID
app.put("/products/:id", (req, res) => {
    const product = products.find(
        item => item.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    const { name, price, description } = req.body;

    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Product name must be a non-empty string"
            });
        }
    }

    if (price !== undefined) {
        if (
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            return res.status(400).json({
                message: "Price must be a valid non-negative number"
            });
        }
    }

    if (name !== undefined) product.name = name.trim();
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    return res.status(200).json({
        message: "Product updated successfully",
        product: product
    });
});

// 5. DELETE PRODUCT BY ID
app.delete("/products/:id", (req, res) => {
    const productIndex = products.findIndex(
        item => item.id === req.params.id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedproduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "product deleted successfully",
        product: deletedproduct
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Product CRUD API is running on http://localhost:${PORT}`);
});