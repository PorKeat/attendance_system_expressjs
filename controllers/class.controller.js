const Class = require("../models/Class.js");

// GET ALL
exports.getClass = async (req, res) => {
    const data = await Class.findAll();
    res.json({
        statusCode: 200,
        message: "Get Data Successfully!",
        data: data
    });
};

// GET ONE
exports.getClassByID = async (req, res) => {
    try {
        const id = req.params.id;
        if (!Number.isNaN(Number(id))) {
            const cls = await Class.findByPk(id);
            if (!cls) {
                return res.status(404).json({ message: "Data not found" });
            }
            res.json(cls);
        } else {
            res.status(400).json({ message: "Invalid parameter!" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
};

// CREATE
exports.createClass = async (req, res) => {
    try {
        const cls = await Class.create(req.body);
        res.status(201).json({
            statusCode: 201,
            message: "Insert Data Successfully!",
            data: cls
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// UPDATE
exports.updateClass = async (req, res) => {
    try {
        await Class.update(req.body, {
            where: { classid: req.params.id }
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
exports.deleteClass = async (req, res) => {
    await Class.destroy({
        where: { classid: req.params.id }
    });
    res.json({ message: "Class deleted" });
};
