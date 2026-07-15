const express = require("express");
const router = express.Router();

const validate = require("../middleware/validation");
const leadController = require("../controllers/leadController");

router.post("/", validate, leadController.createLead);

module.exports = router;
