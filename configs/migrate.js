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

    // Disable FK checks so tables can be dropped in any order
    await Sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
    console.log("Foreign key checks disabled");

    // Drop all tables
    await Sequelize.drop();
    console.log("All tables dropped");

    // Re-enable FK checks
    await Sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
    console.log("Foreign key checks enabled");

    // Recreate all tables fresh
    await Sequelize.sync({ force: true });
    console.log("Migration completed successfully");

    process.exit();
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
})();