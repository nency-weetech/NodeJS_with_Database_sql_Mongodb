import bodyParser from "body-parser";
import express from "express";
import path from "path";
import "dotenv/config";
import sequelize from "./utils/db.js";
import Product from "./models/product.js";
import User from "./models/user.js";
import Cart from "./models/cart.js";
import CartItem from "./models/cartItem.js";
import cookieParser from "cookie-parser";
import Order from "./models/order.js";
import OrderItem from "./models/order-tems.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());

// app.set('views engine', 'ejs');
// app.set('views', 'views');

import productRouter from "./routes/product.js";
import authRouter from "./routes/auth.js";
import cartRouter from './routes/cart.js';
import orderRouter from './routes/order.js';

app.use(authRouter);
app.use( productRouter);
app.use(cartRouter);
app.use(orderRouter)

// db.query("SELECT 1")
//   .then(() => {
//     console.log("Database connection successfully..");
//   })
//   .catch((err) => {
//     console.log("Somethings went wrong while connecting database");
//     console.log(err);
// });

Product.belongsTo(User, { constraints: true, onDelete: "CASCADE" });
User.hasMany(Product);
User.hasOne(Cart, { onDelete: 'CASCADE' });
Cart.belongsTo(User);
Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });
Order.belongsTo(User);
User.hasMany(Order);
Order.belongsToMany(Product, {through : OrderItem});

const port = process.env.PORT;
sequelize
  // .sync({force : true})
  .sync()
  .then((result) => {
    app.listen(port, () => {
      console.log(`server is running on ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
