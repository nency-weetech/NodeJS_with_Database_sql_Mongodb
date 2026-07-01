import { Sequelize } from "sequelize";
import sequelize from "../utils/db.js";

const Cart = sequelize.define('Cart', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  }
});

export default Cart;