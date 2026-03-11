const express = require("express");
const router = express.Router();

const { processRegister, processLogin } = require("../controllers/user");

router.route("/register").post(processRegister);
router.route("/login").post(processLogin);

module.exports = router;
