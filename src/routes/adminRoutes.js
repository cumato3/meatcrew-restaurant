const express = require("express");
const controller = require("../controllers/adminController");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/login", controller.showLogin);
router.post("/login", controller.login);
router.post("/logout", requireAdmin, controller.logout);

router.get("/", requireAdmin, controller.dashboard);
router.post("/gallery", requireAdmin, controller.createGallery);
router.post("/news", requireAdmin, controller.createNews);
router.post("/gallery/:id/delete", requireAdmin, controller.deleteGallery);
router.post("/news/:id/delete", requireAdmin, controller.deleteNews);

module.exports = router;
