const Subject = require("../models/Subject.js");

const handleServerError = (res, err) =>
  res.status(500).json({ message: "Server error", error: err.message });

const isValidId = (id) => !isNaN(Number(id)) && Number(id) > 0;

// GET ALL
exports.getSubject = async (req, res) => {
  try {
    const data = await Subject.findAll();
    res.json({ statusCode: 200, message: "Get Data Successfully!", data });
  } catch (err) {
    handleServerError(res, err);
  }
};

// GET ONE
exports.getSubjectByID = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const subject = await Subject.findByPk(id);
    if (!subject) return res.status(404).json({ message: "Data not found" });

    res.json({
      statusCode: 200,
      message: "Get Data Successfully!",
      data: subject,
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// CREATE
exports.createSubject = async (req, res) => {
  try {
    const { subjectname } = req.body;
    const subject = await Subject.create({ subjectname });
    res
      .status(201)
      .json({
        statusCode: 201,
        message: "Insert Data Successfully!",
        data: subject,
      });
  } catch (err) {
    handleServerError(res, err);
  }
};

// UPDATE
exports.updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const { subjectname } = req.body;
    const [updated] = await Subject.update(
      { subjectname },
      { where: { subjectid: id } },
    );
    if (!updated) return res.status(404).json({ message: "Data not found" });

    const result = await Subject.findByPk(id);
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
exports.deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id))
      return res.status(400).json({ message: "Invalid parameter!" });

    const deleted = await Subject.destroy({ where: { subjectid: id } });
    if (!deleted) return res.status(404).json({ message: "Data not found" });

    res.json({ statusCode: 200, message: "Subject deleted successfully" });
  } catch (err) {
    handleServerError(res, err);
  }
};
