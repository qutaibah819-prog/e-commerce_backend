const express = require("express");
const { getAdminOverviewController } = require("../controllers/product.controller");
const { adminAuth } = require("../middlewares/auth");

const router = express.Router();

router.get("/overview", adminAuth, getAdminOverviewController);

module.exports = router;
