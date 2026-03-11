const Teacher = require("../models/Teacher.js");

const handleServerError = (res, err) =>
  res.status(500).json({ message: "Server error", error: err.message });

const isValidId = (id) => !isNaN(Number(id)) && Number(id) > 0;

// GET ALL
exports.getTeacher = async (req, res) => {
  try {
    const data = await Teacher.findAll();
    res.json({ statusCode: 200, message: "Get Data Successfully!", data });
  } catch (err) {
    handleServerError(res, err);
  }
};

// GET ONE
exports.getTeacherByID = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const teacher = await Teacher.findByPk(id);
    if (!teacher) return res.status(404).json({ message: "Data not found" });

    res.json({
      statusCode: 200,
      message: "Get Data Successfully!",
      data: teacher,
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// CREATE
exports.createTeacher = async (req, res) => {
  try {
    const { teachername } = req.body;
    const teacher = await Teacher.create({ teachername });
    res
      .status(201)
      .json({
        statusCode: 201,
        message: "Insert Data Successfully!",
        data: teacher,
      });
  } catch (err) {
    handleServerError(res, err);
  }
};

// UPDATE
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const { teachername } = req.body;
    const [updated] = await Teacher.update(
      { teachername },
      { where: { teacherid: id } },
    );
    if (!updated) return res.status(404).json({ message: "Data not found" });

    const result = await Teacher.findByPk(id);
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
exports.deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const deleted = await Teacher.destroy({ where: { teacherid: id } });
    if (!deleted) return res.status(404).json({ message: "Data not found" });

    res.json({ statusCode: 200, message: "Teacher deleted successfully" });
  } catch (err) {
    handleServerError(res, err);
  }
};
