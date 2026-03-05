const Attendance = require("../models/Attendance.js");

// GET ALL
exports.getAttendance = async (req, res) => {
    const data = await Attendance.findAll();
    res.json({
        statusCode: 200,
        message: "Get Data Successfully!",
        data: data
    });
};

// GET ONE
exports.getAttendanceByID = async (req, res) => {
    try {
        const id = req.params.id;
        if (!Number.isNaN(Number(id))) {
            const attendance = await Attendance.findByPk(id);
            if (!attendance) {
                return res.status(404).json({ message: "Data not found" });
            }
            res.json(attendance);
        } else {
            res.status(400).json({ message: "Invalid parameter!" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
};

// CREATE
exports.createAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.create(req.body);
        res.status(201).json({
            statusCode: 201,
            message: "Insert Data Successfully!",
            data: attendance
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// UPDATE
exports.updateAttendance = async (req, res) => {
    try {
        await Attendance.update(req.body, {
            where: { attendentid: req.params.id }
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
exports.deleteAttendance = async (req, res) => {
    await Attendance.destroy({
        where: { attendentid: req.params.id }
    });
    res.json({ message: "Attendance deleted" });
};
