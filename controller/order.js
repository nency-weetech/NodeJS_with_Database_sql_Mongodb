import Product from "../models/product.js";
import Order from "../models/order.js";
import { Model } from "sequelize";

const postOrder = async (req, res, next) => {
  try {
    const cart = await req.user.getCart();
    let fetchCart = cart;
    const products = await cart.getProducts();

    const order = await req.user.createOrder();
    order.addProducts(
      products.map((prod) => {
        prod.orderItem = { quantity: prod.CartItem.quantity };
        return prod;
      }),
    );

    await fetchCart.setProducts(null);

    res.status(200).json({
      success: true,
      message: "order is successfully placed!",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await req.user.getOrders({include : ['products']});

    let newMess;
    if(orders.length === 0) {
        newMess = "Nothing Order Yet"
    }else{
        newMess = "Your Orders !"
    }

    res.status(200).json({
      success: true,
      message: newMess,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export { postOrder, getOrders };
