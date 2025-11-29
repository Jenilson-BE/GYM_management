const express = require("express");
const router = express.Router();
const userController = require('../Controllers/user.controller');

router.post("/", userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);
router.get("/email/:email", userController.getUserByEmail);
router.get("/number/:number", userController.getUserByNumber);

module.exports = router;
