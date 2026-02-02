
const pickupLines = require("../pickupLines/pickupLines.json")

const len = pickupLines.pickup.length;

const getRandom = Math.floor(Math.random()*(len))
console.log("Number of pickup lines ", len)
const homePage  =async  (req,res) =>{
    const getRandom = Math.floor(Math.random()*(len))
    res.status(200).json({
        "Pickup": pickupLines.pickup[getRandom]
    })
}

const landingPage = async (req, res) => {
   const banner = `
   ______   __          ______   ______   ______  
/\\  __ \\ /\\ \\        /\\  __ \\ /\\  __ \\ /\\  ___\\ 
\\ \\  __/ \\ \\ \\____   \\ \\  __ \\\\ \\  __ \\\\ \\___  \\
 \\ \\_\\    \\ \\_____\\   \\ \\_\\ \\_\\\\ \\_\\ \\_\\\\/\\_____\\
  \\/_/     \\/_____/    \\/_/\\/_/ \\/_/\\/_/ \\/____/

 [ PLaaS ] v1.0.0
 -------------------------
 > Status: Online
 > Origin: Zotixxx
 > Tools : Express/Node/Vercel
 > Goal: Hitting every pickup line possible
 > Source: Open Source
 -------------------------
    `
    res.type('text/plain').send(banner);
};

module.exports = {
    homePage,landingPage
}   