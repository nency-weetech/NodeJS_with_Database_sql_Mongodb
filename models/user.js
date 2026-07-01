import { Sequelize } from "sequelize";
import sequelize from "../utils/db.js";

const User = sequelize.define('user', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  username :{
    type: Sequelize.STRING,
    allowNull: false
  },
  email :{
    type: Sequelize.STRING,
    allowNull: false
  },
  password : {
    type: Sequelize.STRING,
    allowNull: false
  }

});

export default User;