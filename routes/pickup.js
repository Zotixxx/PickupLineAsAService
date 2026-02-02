const express = require("express");
const router  = express.Router();

const  {
    homePage,landingPage
} = require("../controllers/pickup")

router.route("/").get(landingPage);
router.route("/pickup").get(homePage);

module.exports= router; 