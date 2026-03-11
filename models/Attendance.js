const { DataTypes } = require("sequelize");
const sequelize = require("../configs/database");

const Attendance = sequelize.define(
  "Attendance",
  {
    attendentid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    teacherid: { type: DataTypes.INTEGER },
    studentid: { type: DataTypes.INTEGER },
    subjectid: { type: DataTypes.INTEGER },
    att_date: { type: DataTypes.DATEONLY },
    att_status: { type: DataTypes.TINYINT },
  },
  { tableName: "attendance", timestamps: false },
);

// Associations
Attendance.associate = (models) => {
  Attendance.belongsTo(models.Student, {
    foreignKey: "studentid",
    as: "student",
  });
  Attendance.belongsTo(models.Teacher, {
    foreignKey: "teacherid",
    as: "teacher",
  });
  Attendance.belongsTo(models.Subject, {
    foreignKey: "subjectid",
    as: "subject",
  });
};

module.exports = Attendance;
