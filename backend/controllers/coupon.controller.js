import Coupon from "../models/coupon.model.js";

export const getCoupon = async (req, res) => {
  try {
    // console.log("jjdjj");

    const coupon = await Coupon.findOne({
      userId: req.user._id,
      isActive: true,
    });
    res.json(coupon || null);
  } catch (error) {
    console.log("Error in getCoupon controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const validateCoupon = async (req, res) => {
  try {
    const { code } = req.body;

    const coupon = await Coupon.findOne({
      code: code,
      userId: req.user._id,
      isActive: true,
    });

    if (!coupon) {
      return res.status(404).json({ message: "Coupon not found" });
    }

    if (coupon.expirationDate < new Date()) {
      coupon.isActive = false;
      await coupon.save();
      return res.status(404).json({ message: "Coupon expired" });
    }

    res.json({
      message: "Coupon is valid",
      code: coupon.code,
      discountPercentage: coupon.discountPercentage,
    });
  } catch (error) {
    console.log("Error in validateCoupon controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// controllers/coupon.controller.js

export const createCoupon = async (req, res) => {
  try {
    const { code, discountPercentage, expirationDate } = req.body;

    // ✅ userId must come from req.user (protectRoute)
    const userId = req.user._id;

    // ✅ Check if code already exists
    const exists = await Coupon.findOne({ code });
    if (exists) {
      return res.status(400).json({ message: "Coupon code already exists" });
    }

    // ✅ Check if user already has a coupon
    const userCoupon = await Coupon.findOne({ userId });
    if (userCoupon) {
      return res.status(400).json({ message: "User already has a coupon" });
    }

    // ✅ Create coupon
    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountPercentage,
      expirationDate,
      userId,
    });

    res.json({ message: "Coupon created", coupon });
  } catch (error) {
    console.log("Error creating coupon:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ...existing code...
