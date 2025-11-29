const { GymTool } = require('../Models');

const createGymTool = async (req, res) => {
  try {
    const { name, quantity, conduction } = req.body;
    const tool = await GymTool.create({ name, quantity, conduction });
    res.status(201).json(tool);
  } catch (error) {
    console.error("Error creating gym tool:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
 
const getAllGymTools = async (req, res) => {
  try {
    const tools = await GymTool.findAll();
    res.status(200).json(tools);
  } catch (error) {
    console.error("Error fetching gym tools:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getGymToolById = async (req, res) => {
  try {
    const tool = await GymTool.findByPk(req.params.id);
    if (!tool) return res.status(404).json({ message: "Gym tool not found" });
    res.status(200).json(tool);
  } catch (error) {
    console.error("Error fetching gym tool:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateGymTool = async (req, res) => {
  try {
    const tool = await GymTool.findByPk(req.params.id);
    if (!tool) return res.status(404).json({ message: "Gym tool not found" });

    await tool.update(req.body);
    res.status(200).json(tool);
  } catch (error) {
    console.error("Error updating gym tool:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteGymTool = async (req, res) => {
  try {
    const tool = await GymTool.findByPk(req.params.id);
    if (!tool) return res.status(404).json({ message: "Gym tool not found" });

    await tool.destroy();
    res.status(200).json({ message: "Gym tool deleted successfully" });
  } catch (error) {
    console.error("Error deleting gym tool:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createGymTool,
  getAllGymTools,
  getGymToolById,
  updateGymTool,
  deleteGymTool,
};
