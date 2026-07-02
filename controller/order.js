import Product from "../models/product.js";
import Order from "../models/order.js";
import User from "../models/user.js";


const postOrder = async (req, res, next) => {
  try {
    const userDocument = await User.findById(req.user._id).populate(
      "cart.items.productId",
    );

    if (!userDocument) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const products = userDocument.cart.items.map((i) => {
      return { quantity: i.quantity, productData: {...i.productId._doc} };
    });

    const order = await new Order({
      user: {
        username: userDocument.username,
        userId: userDocument._id,
      },
      products: products,
    });

    await order.save();
    req.user.clearCart(); 
    res.status(200).json({
      success: true,
      message: "Order placed successfully",
      count: order.length,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({'user.userId' : req.user._id});

    let newMess;
    if (orders.length === 0) {
      newMess = "Nothing Order Yet";
    } else {
      newMess = "Your Orders !";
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
