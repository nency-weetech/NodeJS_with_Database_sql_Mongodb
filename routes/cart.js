import express from 'express';
import { getCart, addToCart, deleteFromCart } from '../controller/cart.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/api/cart', verifyJWT, getCart);
router.post('/api/cart/add', verifyJWT, addToCart);
router.post('/api/cart/delete', verifyJWT, deleteFromCart);

export default  router;