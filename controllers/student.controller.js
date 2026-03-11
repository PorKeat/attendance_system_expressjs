const Student = require("../models/Student.js");
const Class = require("../models/Class.js");

const handleServerError = (res, err) =>
  res.status(500).json({ message: "Server error", error: err.message });

const isValidId = (id) => !isNaN(Number(id)) && Number(id) > 0;

// ✅ Add this
const include = [
  { model: Class, as: "class", attributes: ["classid", "classname"] },
];

// GET ALL
exports.getStudent = async (req, res) => {
  try {
    const data = await Student.findAll({ include });
    res.json({ statusCode: 200, message: "Get Data Successfully!", data });
  } catch (err) {
    handleServerError(res, err);
  }
};

// GET ONE
exports.getStudentByID = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const student = await Student.findByPk(id, { include });
    if (!student) return res.status(404).json({ message: "Data not found" });

    res.json({
      statusCode: 200,
      message: "Get Data Successfully!",
      data: student,
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// CREATE
exports.createStudent = async (req, res) => {
  try {
    const { studentname, gender, classid } = req.body;
    const student = await Student.create({ studentname, gender, classid });
    const result = await Student.findByPk(student.studentid, { include }); // ✅ return with class
    res
      .status(201)
      .json({
        statusCode: 201,
        message: "Insert Data Successfully!",
        data: result,
      });
  } catch (err) {
    handleServerError(res, err);
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const { studentname, gender, classid } = req.body;
    const [updated] = await Student.update(
      { studentname, gender, classid },
      { where: { studentid: id } },
    );
    if (!updated) return res.status(404).json({ message: "Data not found" });

    const result = await Student.findByPk(id, { include }); // ✅ return with class
    res.json({
      statusCode: 200,
      message: "Update Data Successfully!",
      data: result,
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const deleted = await Student.destroy({ where: { studentid: id } });
    if (!deleted) return res.status(404).json({ message: "Data not found" });

    res.json({ statusCode: 200, message: "Student deleted successfully" });
  } catch (err) {
    handleServerError(res, err);
  }
};
