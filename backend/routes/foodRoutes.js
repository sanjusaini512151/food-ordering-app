const express = require("express");
const router = express.Router();

// test route
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Food API working 🍔",
  });
});

module.exports = router;
