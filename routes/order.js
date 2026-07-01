import express from 'express';
import { postOrder, getOrders } from '../controller/order.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/create-order',verifyJWT, postOrder);
router.get('/orders', verifyJWT, getOrders);

export default  router;