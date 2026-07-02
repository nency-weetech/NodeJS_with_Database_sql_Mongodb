import { dbConnect } from "../utils/db.js";
import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  cart: {
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
  },
});

userSchema.methods.addToCart = function (product) {
  if (!this.cart) {
    this.cart = { items: [] };
  } else if (!this.cart.items) {
    this.cart.items = [];
  }

  const cartProductIndex = this.cart.items.findIndex(cp => {
    return cp.productId && product._id && cp.productId.toString() === product._id.toString();
  });

  let newQuantity = 1;
  const updatedCartItems = [...this.cart.items];

  if (cartProductIndex >= 0) {
    newQuantity = this.cart.items[cartProductIndex].quantity + 1;
    updatedCartItems[cartProductIndex].quantity = newQuantity;
  } else {
    updatedCartItems.push({
      productId: product._id,
      quantity: newQuantity,
    });
  }

  this.cart.items = updatedCartItems;
  this.markModified('cart'); // Tells mongoose to update the mixed array object
  return this.save();
};

userSchema.methods.removeFromCart = function(productId) {
    if (!this.cart) {
    this.cart = { items: [] };
  } else if (!this.cart.items) {
    this.cart.items = [];
  }

  const updatedCartItems = this.cart.items.filter(item => {
    return items.productId.toString() !== productId.toString();
  })

  this.cart.items = updatedCartItems; 
  return this.save();
}

userSchema.methods.clearCart = function() {
   this.cart = {items : []}
   return this.save()
}
const User = mongoose.model("User", userSchema);
export default User;
