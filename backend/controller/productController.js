import productModel from "../models/productModel.js";

const productFields = ({ productName, category, price, quantity, sku, color }) => ({
    productName,
    category,
    price,
    quantity,
    sku,
    color
});

const handleError = (res, error) => {
    console.error(error);
    const isInvalidInput = error.name === "ValidationError" || error.name === "CastError";
    return res.status(isInvalidInput ? 400 : 500).json({
        success: false,
        message: isInvalidInput ? error.message : "Internal server error"
    });
};

const getProducts = async (req, res) => {
    try {
        const products = await productModel.find({ owner: req.userId }).sort({ createdAt: -1 });
        return res.status(200).json({ success: true, data: products });
    } catch (error) {
        return handleError(res, error);
    }
};

const createProduct = async (req, res) => {
    try {
        const product = await productModel.create({
            ...productFields(req.body || {}),
            owner: req.userId
        });
        return res.status(201).json({ success: true, data: product });
    } catch (error) {
        return handleError(res, error);
    }
};

const updateProduct = async (req, res) => {
    try {
        const product = await productModel.findOneAndUpdate(
            { _id: req.params.id, owner: req.userId },
            productFields(req.body || {}),
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        return res.status(200).json({ success: true, data: product });
    } catch (error) {
        return handleError(res, error);
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await productModel.findOneAndDelete({
            _id: req.params.id,
            owner: req.userId
        });
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        return res.status(200).json({ success: true, message: "Product deleted successfully" });
    } catch (error) {
        return handleError(res, error);
    }
};

export { getProducts, createProduct, updateProduct, deleteProduct };
