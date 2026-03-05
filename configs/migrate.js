const Sequelize = require("./database");
const Attendance = require("../models/Attendance");
const Class = require("../models/Class");
const Student = require("../models/Student");
const Subject = require("../models/Subject");
const Teacher = require("../models/Teacher");

(async () => {
  try {
    await Sequelize.authenticate();
    console.log("Database connected");

    await Sequelize.sync({ alter: true });
    console.log("Migration completed successfully");

    process.exit();
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
})();
