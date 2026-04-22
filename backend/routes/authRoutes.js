const express = require("express");
const router = express.Router();
const { register, login, getAllUsers, getProfile } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/register", register);
router.post("/login", login);

router.get("/admin/users", authMiddleware, roleMiddleware("admin"), getAllUsers);
router.get("/profile", authMiddleware, getProfile);

module.exports = router;
