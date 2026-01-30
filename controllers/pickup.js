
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

const testingPage  =async  (req,res) =>{
    res.status(200).json({
        pickup:"Testing Page Sucessfully configured"
    })
}

module.exports = {
    homePage,testingPage
}