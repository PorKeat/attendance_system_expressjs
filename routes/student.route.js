const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");
const auth = require("../middleware/auth.middleware");

router.use(auth);

router.get("/", studentController.getStudent);
router.get("/:id", studentController.getStudentByID);
router.post("/", studentController.createStudent);
router.put("/:id", studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);

module.exports = router;
