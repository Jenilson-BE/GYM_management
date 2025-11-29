const express = require("express");
const router = express.Router();
const supplementController = require('../Controllers/supplement.Controller');

router.post("/", supplementController.createSupplement);
router.get("/", supplementController.getAllSupplements);
router.get("/:id", supplementController.getSupplementById);
router.put("/:id", supplementController.updateSupplement);
router.delete("/:id", supplementController.deleteSupplement);

module.exports = router;
