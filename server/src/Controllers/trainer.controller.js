const { Trainer } = require('../Models');

const createTrainer = async (req, res) => {
  try {
    const { name, number, email, address, experiences } = req.body;

    const existing = await Trainer.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: "Trainer with this email already exists." });

    const trainer = await Trainer.create({ name, number, email, address, experiences });
    res.status(201).json(trainer);
  } catch (error) {
    console.error("Error creating trainer:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.findAll();
    res.status(200).json(trainers);
  } catch (error) {
    console.error("Error fetching trainers:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ message: "Trainer not found" });
    res.status(200).json(trainer);
  } catch (error) {
    console.error("Error fetching trainer:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ message: "Trainer not found" });

    await trainer.update(req.body);
    res.status(200).json(trainer);
  } catch (error) {
    console.error("Error updating trainer:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) return res.status(404).json({ message: "Trainer not found" });

    await trainer.destroy();
    res.status(200).json({ message: "Trainer deleted successfully" });
  } catch (error) {
    console.error("Error deleting trainer:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createTrainer,
  getAllTrainers,
  getTrainerById,
  updateTrainer,
  deleteTrainer,
};
