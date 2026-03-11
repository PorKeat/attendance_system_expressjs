const { DataTypes } = require("sequelize");
const sequelize = require("../configs/database");
const Class = require("./Class.js");

const Student = sequelize.define(
  "Student",
  {
    studentid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    studentname: { type: DataTypes.STRING, allowNull: false },
    gender: { type: DataTypes.CHAR(1) },
    classid: { type: DataTypes.INTEGER },
  },
  { tableName: "student", timestamps: false },
);

// Association
Student.belongsTo(Class, { foreignKey: "classid", as: "class" });

module.exports = Student;
