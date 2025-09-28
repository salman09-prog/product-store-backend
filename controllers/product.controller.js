import Product from "../models/product.model.js";

export const createProduct = async (req, res) => {
    const { name, price, image } = req.body;
    if (!name, !price, !image) {
        return res.status(404).json({ success: false, message: "Please provide all product details" })
    };

    const newProduct = await Product.create({
        name,
        price,
        image
    });

    await newProduct.save();
    

    return res.status(200).json({ success: true, message: "Product created successfully", data: newProduct });
}

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        return res.status(200).json({ success: true, data: products });

    } catch (error) {
        console.error("Error in finding products", error);

    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedProduct) {
            return res.status(201).json({ success: false, message: "Product not found" });
        }

        return res.status(200).json({ success: true, data: updatedProduct, message: "Product updated successfully" });

    } catch (error) {
        console.error("Error in updating product", error);

    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await Product.findByIdAndDelete(id, req.body, { new: true });
        if (!deletedProduct) {
            return res.status(201).json({ success: false, message: "Product not found" });
        }

        return res.status(200).json({ success: true, data: deleteProduct, message: "Product deleted successfully" });

    } catch (error) {
        console.error("Error in deleting product", error);
    }
}