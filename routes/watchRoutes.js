const {getAllWatchs} = require("../controllers/watchController");
const express = require("express");
const router = express.Router();
router.get("/watchs",getAllWatchs);
module.exports = router;
