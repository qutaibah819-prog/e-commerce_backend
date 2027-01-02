const express = require("express");
const {
    createOrderController,
    getUserOrdersController,
    getOrderDetailsController,
    updateOrderController,
    removeOrderItemController,
    deleteOrderController
} = require("../controllers/order.controller");
const { userAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/", userAuth, createOrderController);
router.get("/my-orders", userAuth, getUserOrdersController);
router.get("/:id", userAuth, getOrderDetailsController);
router.patch("/:id", userAuth, updateOrderController);
router.delete("/:id/items/:itemId", userAuth, removeOrderItemController);
router.delete("/:id", userAuth, deleteOrderController);

module.exports = router;
