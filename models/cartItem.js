import { Sequelize } from "sequelize";
import sequelize from "../utils/db.js";

const CartItem = sequelize.define('CartItem', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  quantity: {
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 1
  }
});

export default CartItem;