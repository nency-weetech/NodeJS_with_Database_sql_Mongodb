// import db from "../utils/db.js";

// class Product {
//   constructor(id, title, price, description, imageUrl) {
//     this.id = id;
//     this.title = title;
//     this.price = parseFloat(price);
//     this.description = description;
//     this.imageUrl = imageUrl;
//   }

//   async save() {
//     const query = `
//     INSERT INTO products (title, price, description, image)
//     VALUES (?, ?, ?, ?)`;

//     const values = [this.title, this.price, this.description, this.imageUrl];

//     const [result] = await db.execute(query, values);
//     return result;
//   }

//   static async fetchAll() {
//     try {
//       const [rows] = await db.execute(
//         "SELECT * FROM products ORDER BY id DESC",
//       );
//       return rows;
//     } catch (err) {
//       console.error("Error fetching products from database:", err.message);
//       throw new Error(
//         "Could not retrieve product listings. Please try again later.",
//       );
//     }
//   }

//   static async findById(id) {
//     try {
//       const [rows] = await db.execute("SELECT * FROM products WHERE id=?", [
//         id,
//       ]);

//       return rows.length > 0 ? rows[0] : null;
//     } catch (error) {
//       console.error(`Error finding product with ID ${id}:`, err.message);
//       throw err;
//     }
//   }

//   async updateProd() {
//     try {
//       const rawValues = [
//         this.title,
//         this.price,
//         this.description,
//         this.imageUrl,
//         this.id,
//       ];
//       const values = rawValues.map((val) => (val === undefined ? null : val));

//       let query;
//       let finalValues;

//       if (this.imageUrl) {
//         query = `UPDATE products SET title=?, price=?, description=?, image=? WHERE id=?`;
//         finalValues = values;
//       } else {
//         query = `UPDATE products SET title=?, price=?, description=? WHERE id=?`;
//         finalValues = [this.title, this.price, this.description, this.id].map(
//           (val) => (val === undefined ? null : val),
//         );
//       }

//       const [row] = await db.execute(query, finalValues);
//       return row;
//     } catch (error) {
//       console.error(
//         `Error updating product with ID ${this.id}:`,
//         error.message,
//       );
//       throw error;
//     }
//   }

//   static async deleteProd(id) {
//     const [rows] = await db.execute(
//       `
//             DELETE FROM products WHERE id=?
//         `,
//       [id],
//     );

//     return rows.length > 0 ? rows[0] : null;
//   }
// }

// export default Product;

//use sequelize method to create model 

import { Sequelize } from "sequelize";
import sequelize from "../utils/db.js";

const Product = sequelize.define('product', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  title :{
    type: Sequelize.STRING,
    allowNull: false
  },
  price :{
    type: Sequelize.DOUBLE,
    allowNull: false
  },
  imageUrl : {
    type: Sequelize.STRING,
    allowNull: false
  },
  description : {
    type: Sequelize.STRING,
    allowNull: false
  }

});

export default Product;