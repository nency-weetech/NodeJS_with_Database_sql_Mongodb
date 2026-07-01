import express from 'express';

import { getShopPage, addProduct , getProductById, updateProduct, deleteProd} from "../controller/product.js";
import { verifyJWT } from '../middleware/auth.middleware.js';
const router = express.Router();

router.use(verifyJWT)
router.get('/', getShopPage);
router.post('/add-product', addProduct);
router.get('/product/:id', getProductById);
router.put('/update-product/:id', updateProduct);
router.delete('/delete-product/:id', deleteProd);

export default router;