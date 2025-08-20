const mongoose = require("mongoose");


const connectDB = async () => {
    await mongoose.connect("mongodb+srv://sandeepsinghcourses:19TVltam5nxvIGOc@cluster0.wobpl3b.mongodb.net/devTinder");
};

module.exports = connectDB;