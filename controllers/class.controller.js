const Class = require("../models/Class.js");

// GET ALL
exports.getClass = async (req, res) => {
  try {
    const data = await Class.findAll();
    res.json({ statusCode: 200, message: "Get Data Successfully!", data });
  } catch (err) {
    console.error('❌ getClass ERROR:', err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET ONE
exports.getClassByID = async (req, res) => {
  try {
    const id = req.params.id;
    if (Number.isNaN(Number(id)))
      return res.status(400).json({ message: "Invalid parameter!" });

    const cls = await Class.findByPk(id);
    if (!cls)
      return res.status(404).json({ message: "Data not found" });

    res.json({ statusCode: 200, message: "Get Data Successfully!", data: cls });
  } catch (err) {
    console.error('❌ getClassByID ERROR:', err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// CREATE
exports.createClass = async (req, res) => {
  try {
    const { classname } = req.body;
    const cls = await Class.create({ classname });
    res.status(201).json({ statusCode: 201, message: "Insert Data Successfully!", data: cls });
  } catch (err) {
    console.error('❌ createClass ERROR:', err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// UPDATE
exports.updateClass = async (req, res) => {
  try {
    const id = req.params.id;
    const { classname } = req.body;

    const cls = await Class.findByPk(id);
    if (!cls)
      return res.status(404).json({ message: "Data not found" });

    await Class.update({ classname }, { where: { classid: id } });

    const result = await Class.findByPk(id);
    res.json({ statusCode: 200, message: "Update Data Successfully!", data: result });
  } catch (err) {
    console.error('❌ updateClass ERROR:', err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE
exports.deleteClass = async (req, res) => {
  try {
    const id = req.params.id;
    const cls = await Class.findByPk(id);
    if (!cls)
      return res.status(404).json({ message: "Data not found" });

    await Class.destroy({ where: { classid: id } });
    res.json({ statusCode: 200, message: "Class deleted" });
  } catch (err) {
    console.error('❌ deleteClass ERROR:', err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};