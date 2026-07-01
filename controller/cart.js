import Product from "../models/product.js";
import CartItem from "../models/cartItem.js";

const getCart = async (req, res) => {
  try {
    // Automatically retrieve or initialize an empty cart for the user if none exists
    let cart = await req.user.getCart();
    if (!cart) {
      cart = await req.user.createCart();
    }

    // Eagerly load associated products along with their intermediate CartItem quantity
    const products = await cart.getProducts();

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// 2. ADD PRODUCT TO CART (OR INCREMENT QUANTITY)
const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res
        .status(400)
        .json({ success: false, error: "Product ID is required." });
    }

    // Ensure the cart exists
    let cart = await req.user.getCart();
    if (!cart) {
      cart = await req.user.createCart();
    }

    // Check if the product is already in the cart
    const existingProducts = await cart.getProducts({
      where: { id: productId },
    });
    let product;
    let newQuantity = 1;

    if (existingProducts.length > 0) {
      product = existingProducts[0];
    }

    if (product) {
      // Item exists, grab current quantity and increment it
      const oldQuantity = product.CartItem.quantity;
      newQuantity = oldQuantity + 1;
      await cart.addProduct(product, { through: { quantity: newQuantity } });
    } else {
      // Fresh new item addition
      const productToAdd = await Product.findByPk(productId);
      if (!productToAdd) {
        return res
          .status(404)
          .json({ success: false, error: "Product not found." });
      }
      await cart.addProduct(productToAdd, {
        through: { quantity: newQuantity },
      });
    }

    res.status(200).json({
      success: true,
      message: "Product added to cart successfully!",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// ❌ 3. REMOVE PRODUCT FROM CART ENTIRELY
const deleteFromCart = async (req, res) => {
  try {
    const { productId } = req.body;

    const cart = await req.user.getCart();
    if (!cart) {
      return res.status(404).json({ success: false, error: "Cart not found." });
    }

    const products = await cart.getProducts({ where: { id: productId } });
    if (products.length === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Product not in cart." });
    }

    const product = products[0];
    // This wipes the association record inside the junction table
    await product.CartItem.destroy();

    res.status(200).json({
      success: true,
      message: "Product removed from cart successfully.",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export { getCart, addToCart, deleteFromCart };
