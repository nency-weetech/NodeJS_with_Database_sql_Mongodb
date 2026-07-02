// import {  dbConnect } from "../utils/db.js";
// import mongoose from "mongoose";


//use mongodbClient ::::

// class Product {
//   constructor(title, price, description, imageUrl) {
//     this.title = title;
//     this.price = parseFloat(price);
//     this.description = description;
//     this.imageUrl = imageUrl;
//   }

//   async save() {
//     const db = getDb();
//     const result = await db.collection("products").insertOne(this);
//     return result;
//   }

//   static async fetchAll() {
//     try {
//       const db = getDb();
//       const result = await db.collection("products").find().toArray();
//       return result;
//     } catch (err) {
//       console.error("Error fetching products from database:", err.message);
//       throw new Error(
//         "Could not retrieve product listings. Please try again later.",
//       );
//     }
//   }

//   static async findById(id) {
//     try {
//       // const [rows] = await db.execute("SELECT * FROM products WHERE id=?", [
//       //   id,
//       // ]);
//       const db = getDb();
//       const row = await db
//         .collection("products")
//         .find({ _id: new mongodb.ObjectId(id) })
//         .next();
//       return row;
//     } catch (error) {
//       console.error(`Error finding product with ID ${id}:`, error.message);
//       throw error;
//     }
//   }

//   async updateProd(id) {
//     try {
//       const db = getDb();
//       const updatedProd = await db
//         .collection("products")
//         .updateOne({ _id: new mongodb.ObjectId(id) }, { $set: this });

//       return updatedProd;
//     } catch (error) {
//       console.error(
//         `Error updating product with ID ${this.id}:`,
//         error.message,
//       );
//       throw error;
//     }
//   }

//   static async deleteProd(id) {
//     try {
//       const db = getDb();
//       const product = await db.collection("products").deleteOne({ _id: new mongodb.ObjectId(id) });

//       return product;
//     } catch (error) {
//       console.error(
//         `Error updating product with ID ${this.id}:`,
//         error.message,
//       );
//       throw error;
//     }
//   }
// }

// export default Product;

//use mongoose method to create model


import {  dbConnect } from "../utils/db.js";
import mongoose, {Schema} from "mongoose";

const productSchema = new mongoose.Schema({
  title :{
    type: String,
    required : true
  },
  price :{
    type: Number,
    required : true
  },
    description : {
    type: String,
    required : true
  },
  imageUrl : {
    type: String,
    required : true
  },
  userId : {
    type : Schema.Types.ObjectId,
    ref : 'User',
    required : true
  }

});

const Product = mongoose.model('Product', productSchema);
export default Product;
