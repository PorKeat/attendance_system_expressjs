const Student = require("../models/Student.js");

// GET ALL
exports.getStudent = async (req, res) => {
  const data = await Student.findAll();
  let d = {
    statusCode: 200,
    message: "Get Data Successfully!",
    data: data,
  };
  res.json(d);
};

// GET ONE DATA
exports.getStudentByID = async (req, res) => {
  try {
    const id = req.params.id;
    if (!Number.isNaN(Number(id))) {
      // if param is number
      const student = await Student.findByPk(id);
      if (!student) {
        return res.status(404).json({ message: "Data not found" });
      }
      res.json(student);
    } else {
      return res.status(400).json({ message: "Invalid parameter!" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// CREATE
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      statusCode: 201,
      message: "Insert Data Successfully!",
      data: student,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    await Student.update(req.body, {
      where: { studentid: req.params.id },
    });
    let rs = {
      statusCode: 200,
      message: "Update Data Successfully!",
      data: req.body,
    };
    res.status(200).json(rs);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  await Student.destroy({
    where: { studentid: req.params.id },
  });
  res.json({ message: "Student deleted" });
};
