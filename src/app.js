const express = require("express");

const connectDB = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");
app.use(express.json());
app.use(cookieParser());
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request")

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);


connectDB().then(() => {
    console.log("DataBase connection Established...");
    app.listen(7000, () => { console.log("server is succesfully listenong to port 7000..."); });
}).catch((err) => {
    console.error("DataBase cnnot be connected!!");
});

// app.listen(3000, () => { console.log("server is succesfully listenong to port 3000..."); });