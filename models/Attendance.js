const { DataTypes } = require("sequelize");
const sequelize = require("../configs/database");

const Attendance = sequelize.define("Attendance", {
  attendentid: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  teacherid: {
    type: DataTypes.INTEGER,
  },
  studentid: {
    type: DataTypes.INTEGER,
  },
  subjectid: {
    type: DataTypes.INTEGER,
  },
  att_date: {
    type: DataTypes.DATE,
  },
  att_status: {
    type: DataTypes.TINYINT,
  },
}, {
  tableName: "attendance",
  timestamps: false,
});

module.exports = Attendance;
