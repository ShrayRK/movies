const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

const IntializeConnection =  async () => {
await  mongoose
.connect(mongoUri)
.then(()=>{
    console.log("Database Connected.")
})
.catch((error) => {
    console.log("Error while connecting to databse", error)
});
}

module.exports = { IntializeConnection }