const Vanne = require("../models/Vanne");

exports.createVanne = async (req, res) => {
  const { name, status, description, level, longitude, latitude } = req.body;
  try {
    const vanne = new Vanne({
      name,
      status,
      description,
      level,
      longitude,
      latitude,
    });
    const savedVanne = await vanne.save();
    res.status(201).json(savedVanne); // 201 ok created
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllVannes = async (req, res) => {
  try {
    const vannes = await Vanne.find();
    res.json(vannes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateVanne = async (req, res) => {
  const { id } = req.params;
  const { name, status, description, level, longitude, latitude } = req.body;
  try {
    const vanne = await Vanne.findByIdAndUpdate(id, {
      name,
      status,
      description,
      level,
      longitude,
      latitude,
    });
    res.json(vanne);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteVanne = async (req, res) => {
  const { id } = req.params;
  try {
    await Vanne.findByIdAndDelete(id);
    res.json({ message: "Vanne deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
