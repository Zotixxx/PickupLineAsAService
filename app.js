const express =  require("express");
const app = express();


// app.get("/", (req,res)=>{
//     res.send("This is endpoint response");

// })

// app.get("/pickup",(req,res)=>{
//     res.send("Here is a pickup line")
// })
const PORT = process.env.PORT || 5000;

//middleware
const path  = require("./routes/pickup");
app.use("/pickup",path);


const start =  async () => {
    try{
        app.listen(PORT, ()=>{
            console.log(`Listeing to Port ${PORT} `);
        })
    } catch{
        (error)=>{
            console.log(error);
        }
    }
}
start();
