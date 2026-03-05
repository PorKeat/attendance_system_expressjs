const Subject = require("../models/Subject.js");

// GET ALL
exports.getSubject = async (req, res) => {
    const data = await Subject.findAll();
    res.json({
        statusCode: 200,
        message: "Get Data Successfully!",
        data: data
    });
};

// GET ONE
exports.getSubjectByID = async (req, res) => {
    try {
        const id = req.params.id;
        if (!Number.isNaN(Number(id))) {
            const subject = await Subject.findByPk(id);
            if (!subject) {
                return res.status(404).json({ message: "Data not found" });
            }
            res.json(subject);
        } else {
            res.status(400).json({ message: "Invalid parameter!" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
};

// CREATE
exports.createSubject = async (req, res) => {
    try {
        const subject = await Subject.create(req.body);
        res.status(201).json({
            statusCode: 201,
            message: "Insert Data Successfully!",
            data: subject
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// UPDATE
exports.updateSubject = async (req, res) => {
    try {
        await Subject.update(req.body, {
            where: { subjectid: req.params.id }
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
exports.deleteSubject = async (req, res) => {
    await Subject.destroy({
        where: { subjectid: req.params.id }
    });
    res.json({ message: "Subject deleted" });
};
