import express from "express";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";
import {
  getCoupon,
  validateCoupon,
  createCoupon,
} from "../controllers/coupon.controller.js";

const router = express.Router();

router.get("/", protectRoute, getCoupon);
router.post("/create", protectRoute, adminRoute, createCoupon);

router.post("/validate", protectRoute, validateCoupon);

export default router;
