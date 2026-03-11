const Attendance = require("../models/Attendance.js");
const Student = require("../models/Student.js");
const Teacher = require("../models/Teacher.js");
const Subject = require("../models/Subject.js");

// ─── Define associations directly here ───────────────────────────────────────
Attendance.belongsTo(Student, { foreignKey: "studentid", as: "student" });
Attendance.belongsTo(Teacher, { foreignKey: "teacherid", as: "teacher" });
Attendance.belongsTo(Subject, { foreignKey: "subjectid", as: "subject" });

const include = [
  { model: Student, as: "student", attributes: ["studentid", "studentname"] },
  { model: Teacher, as: "teacher", attributes: ["teacherid", "teachername"] },
  { model: Subject, as: "subject", attributes: ["subjectid", "subjectname"] },
];

// GET ALL
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.findAll({ include });
    res.json({ statusCode: 200, message: "Get Data Successfully!", data });
  } catch (err) {
    console.error("❌ getAttendance ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET ONE
exports.getAttendanceByID = async (req, res) => {
  try {
    const id = req.params.id;
    if (Number.isNaN(Number(id)))
      return res.status(400).json({ message: "Invalid parameter!" });

    const attendance = await Attendance.findByPk(id, { include });
    if (!attendance) return res.status(404).json({ message: "Data not found" });

    res.json({
      statusCode: 200,
      message: "Get Data Successfully!",
      data: attendance,
    });
  } catch (err) {
    console.error("❌ getAttendanceByID ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// CREATE
exports.createAttendance = async (req, res) => {
  try {
    const { teacherid, studentid, subjectid, att_date, att_status } = req.body;
    const attendance = await Attendance.create({
      teacherid,
      studentid,
      subjectid,
      att_date,
      att_status,
    });
    const result = await Attendance.findByPk(attendance.attendentid, {
      include,
    });
    res
      .status(201)
      .json({
        statusCode: 201,
        message: "Insert Data Successfully!",
        data: result,
      });
  } catch (err) {
    console.error("❌ createAttendance ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// UPDATE
exports.updateAttendance = async (req, res) => {
  try {
    const id = req.params.id;
    const { teacherid, studentid, subjectid, att_date, att_status } = req.body;

    const attendance = await Attendance.findByPk(id);
    if (!attendance) return res.status(404).json({ message: "Data not found" });

    await Attendance.update(
      { teacherid, studentid, subjectid, att_date, att_status },
      { where: { attendentid: id } },
    );

    const result = await Attendance.findByPk(id, { include });
    res.json({
      statusCode: 200,
      message: "Update Data Successfully!",
      data: result,
    });
  } catch (err) {
    console.error("❌ updateAttendance ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE
exports.deleteAttendance = async (req, res) => {
  try {
    const id = req.params.id;
    const attendance = await Attendance.findByPk(id);
    if (!attendance) return res.status(404).json({ message: "Data not found" });

    await Attendance.destroy({ where: { attendentid: id } });
    res.json({ statusCode: 200, message: "Attendance deleted" });
  } catch (err) {
    console.error("❌ deleteAttendance ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
