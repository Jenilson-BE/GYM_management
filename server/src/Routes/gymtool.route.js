const express = require("express");
const router = express.Router();
const gymToolController = require("../Controllers/gymtool.controller");

router.post("/", gymToolController.createGymTool);
router.get("/", gymToolController.getAllGymTools);
router.get("/:id", gymToolController.getGymToolById);
router.put("/:id", gymToolController.updateGymTool);
router.delete("/:id", gymToolController.deleteGymTool);

module.exports = router;
