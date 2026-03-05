const Teacher = require("../models/Teacher.js");

// GET ALL
exports.getTeacher = async (req, res) => {
    const data = await Teacher.findAll();
    res.json({
        statusCode: 200,
        message: "Get Data Successfully!",
        data: data
    });
};

// GET ONE
exports.getTeacherByID = async (req, res) => {
    try {
        const id = req.params.id;
        if (!Number.isNaN(Number(id))) {
            const teacher = await Teacher.findByPk(id);
            if (!teacher) {
                return res.status(404).json({ message: "Data not found" });
            }
            res.json(teacher);
        } else {
            res.status(400).json({ message: "Invalid parameter!" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
};

// CREATE
exports.createTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.create(req.body);
        res.status(201).json({
            statusCode: 201,
            message: "Insert Data Successfully!",
            data: teacher
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// UPDATE
exports.updateTeacher = async (req, res) => {
    try {
        await Teacher.update(req.body, {
            where: { teacherid: req.params.id }
        });
        res.json({
            statusCode: 200,
            message: "Update Data Successfully!",
            data: req.body
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
};

// DELETE
exports.deleteTeacher = async (req, res) => {
    await Teacher.destroy({
        where: { teacherid: req.params.id }
    });
    res.json({ message: "Teacher deleted" });
};
