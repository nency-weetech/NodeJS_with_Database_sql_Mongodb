import Product from "../models/product.js";
import User from "../models/user.js";

const getCart = async (req, res) => {
  try {

    const userDocument = await User.findById(req.user._id).populate(
      "cart.items.productId",
    );

    if (!userDocument) {
      return res.status(404).json({ success: false, error: "User not found" });
    }
 
    const cartItems =
      userDocument.cart && userDocument.cart.items
        ? userDocument.cart.items
        : [];

    return res.status(200).json({
      success: true,
      data: cartItems,
    });
  } catch (error) {
    console.error("Get Cart Error:", error.message);
    return res.status(500).json({ success: false, error: "Server Error" });
  }
};

const postToCart = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, error: "Product not found" });
    }

    const userDocument = await User.findById(req.user._id);
    if (!userDocument) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const result = await userDocument.addToCart(product);

    return res.status(200).json({ success: true, cart: result.cart });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};


const deleteFromCart = async (req, res) => {
  try {
    const { productId } = req.body;

    const result = await req.user.removeFromCart(productId);

    res.status(200).json({
      success: true,
      message: "Product removed from cart successfully.",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export { getCart, postToCart, deleteFromCart };
