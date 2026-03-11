const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendance.controller");

router.get("/", attendanceController.getAttendance);
router.get("/:id", attendanceController.getAttendanceByID);
router.post("/", attendanceController.createAttendance);
router.put("/:id", attendanceController.updateAttendance);
router.delete("/:id", attendanceController.deleteAttendance);

module.exports = router;
