const express = require("express");
const router = express.Router();
const classController = require("../controllers/class.controller");

router.get("/", classController.getClass);
router.get("/:id", classController.getClassByID);
router.post("/", classController.createClass);
router.put("/:id", classController.updateClass);
router.delete("/:id", classController.deleteClass);

module.exports = router;
