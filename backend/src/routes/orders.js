import { Router } from "express";

import {
  cancelOrder,
  checkout,
  getOrderById,
  getOrders,
} from "../controllers/orderController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.post("/checkout", checkout);
router.get("/", getOrders);
router.get("/:id", getOrderById);
router.post("/:id/cancel", cancelOrder);

export default router;
