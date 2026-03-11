const express = require("express");
const router = express.Router();
const subjectController = require("../controllers/subject.controller");

router.get("/", subjectController.getSubject);
router.get("/:id", subjectController.getSubjectByID);
router.post("/", subjectController.createSubject);
router.put("/:id", subjectController.updateSubject);
router.delete("/:id", subjectController.deleteSubject);

module.exports = router;
