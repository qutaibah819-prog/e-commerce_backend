const express = require("express");
const {
    createOrderController,
    cancelOrderController,
    getOrderDetailsController
} = require("../controllers/order.controller");
const { commonAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/", commonAuth, createOrderController);
router.get("/:id", commonAuth, getOrderDetailsController);
router.delete("/:id", commonAuth, cancelOrderController);

module.exports = router;
