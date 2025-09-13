const express = require("express");
const { signup } = require("../../controller/admin/admin.controller");
const router = express.Router();

router.post("/signup", signup);

module.exports = router;
