import bodyParser from "body-parser";
import express from "express";
import path from "path";
import mongoose from 'mongoose';
import "dotenv/config";
import { dbConnect }from "./utils/db.js";
import cookieParser from "cookie-parser";
import session from "express-session";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret : process.env.SESSION_SECRET,
  resave : false,
  saveUninitialized : false,
  cookie: {
    secure : false,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

import productRouter from "./routes/product.js";
import authRouter from "./routes/auth.js";
import cartRouter from './routes/cart.js';
import orderRouter from './routes/order.js';

app.use(authRouter);
app.use( productRouter);
app.use(cartRouter);
app.use(orderRouter)

const port = process.env.PORT;

dbConnect()
.then(() => {
  app.listen(port, () => {
    console.log(`server is running on ${port}`);
  });
});
