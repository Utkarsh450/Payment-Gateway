const express = require("express");
const { createProduct, getItem } = require("../controllers/product.controller");
const router = express.Router();

router.post("/create", createProduct)
router.get("/getItem", getItem)

module.exports = router;