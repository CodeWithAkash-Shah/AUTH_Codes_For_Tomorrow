const mongoose = require('mongoose')

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_DB);
        console.log("Connected to DB")
    } catch (error) {
        console.log("Db connection failed", error)
    }
}

module.exports = connectDB;

