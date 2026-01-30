const express = require("express");
const router  = express.Router();

const  {
    homePage,testingPage
} = require("../controllers/pickup")

router.route("/").get(homePage);
router.route("/testing").get(testingPage);

module.exports= router; 