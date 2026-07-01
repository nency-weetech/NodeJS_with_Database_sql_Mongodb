// import mysql from 'mysql2';

// const pool = mysql.createPool({
//     host: process.env.DB_HOST,
//     user : process.env.DB_USER,
//     database : process.env.DB_NAME,
//     password : process.env.DB_PASSWORD
// })

// export default pool.promise();

import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  { dialect: "mysql", host: "localhost" }
);

export default sequelize;
