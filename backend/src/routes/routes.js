const express = require("express");
const Razorpay = require("razorpay");

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// AI Route
router.post("/suggest", async (req, res) => {
  const suggestions = [
    "Sounds good!",
    "I agree.",
    "Can you tell me more?",
    "Thanks for sharing.",
  ];

  const reply =
    suggestions[Math.floor(Math.random() * suggestions.length)];

  res.json({
    success: true,
    reply,
  });
});

// Payment Route
router.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: 100 * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (error) {
    console.error(error);
console.log(process.env.RAZORPAY_KEY_ID);
console.log(process.env.RAZORPAY_KEY_SECRET);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;