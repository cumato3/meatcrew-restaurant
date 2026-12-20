const express = require("express");
const controller = require("../controllers/pageController");

const router = express.Router();

router.get("/", controller.home);
router.post("/contact", controller.contact);

module.exports = router;
