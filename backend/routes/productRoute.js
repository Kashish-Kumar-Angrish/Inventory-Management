import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct
} from '../controller/productController.js';

const productRouter = express.Router();

productRouter.use(authMiddleware);
productRouter.get('/', getProducts);
productRouter.post('/', createProduct);
productRouter.put('/:id', updateProduct);
productRouter.delete('/:id', deleteProduct);

export default productRouter;
