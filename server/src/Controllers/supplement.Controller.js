const { Supplement } = require('../Models');

const createSupplement = async (req, res) => {
  try {
    const { name, image, price, ratings } = req.body;
    const supplement = await Supplement.create({ name, image, price, ratings });
    res.status(201).json(supplement);
  } catch (error) {
    console.error("Error creating supplement:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllSupplements = async (req, res) => {
  try {
    const supplements = await Supplement.findAll();
    res.status(200).json(supplements);
  } catch (error) {
    console.error("Error fetching supplements:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getSupplementById = async (req, res) => {
  try {
    const supplement = await Supplement.findByPk(req.params.id);
    if (!supplement) return res.status(404).json({ message: "Supplement not found" });
    res.status(200).json(supplement);
  } catch (error) {
    console.error("Error fetching supplement:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateSupplement = async (req, res) => {
  try {
    const supplement = await Supplement.findByPk(req.params.id);
    if (!supplement) return res.status(404).json({ message: "Supplement not found" });

    await supplement.update(req.body);
    res.status(200).json(supplement);
  } catch (error) {
    console.error("Error updating supplement:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteSupplement = async (req, res) => {
  try {
    const supplement = await Supplement.findByPk(req.params.id);
    if (!supplement) return res.status(404).json({ message: "Supplement not found" });

    await supplement.destroy();
    res.status(200).json({ message: "Supplement deleted successfully" });
  } catch (error) {
    console.error("Error deleting supplement:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createSupplement,
  getAllSupplements,
  getSupplementById,
  updateSupplement,
  deleteSupplement,
};
