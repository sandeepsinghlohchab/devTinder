const express = require("express");
// const cors = require("cors");

const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/", (req, res) => { res.send("Hello first page!") });

// app.use("/hello", (req, res) => { res.send("Hello Hello Hello Hello") });

const users = {
    "name": "Sandeep",
    "lastname": "singh",
    "rollNo": 1
}

app.get("/hello", (req, res) => { res.send("hello") });

app.get("/hello/2", (req, res) => { res.send("users") });

app.get("/user", (req, res) => {
    req.query
    res.send(req.query)
});


// app.get("/ab\\+c", (req, res) => { res.send("users123") });// will match the code ab+c 

// app.get("ab+c", (req, res) => { res.send("users123") }); //it will run if we use abc abbc abbbc abb..c

// app.get("ab?c", (req, res) => { res.send("users123") }); // it will run even to make b optional 

// app.get("a(bd)?c", (req, res) => { res.send("users123") }); // now bd become optional

// app.get(/.*fly$/, (req, res) => { res.send("users12356") }); // now bd become optional

// app.get(/a/, (req, res) => { res.send("users") });

// app.get(/a/, (req, res) => { res.send("users") }); // will use any route with a containing in it like cab it will run

// app.get("/user/:userId/:name/:pass", (req, res) => {
//     console.log("xyz", req.params);
//     res.send("User defined");
// });

// app.get("/user/:userId/:name/:pass", (req, res) => {
//     console.log("xyz", req.params);
//     res.send("User defined");
// });





// app.get("ab?c", (req, res) => {
//     res.send("Hello get1 call");
// });



// app.get("/user/ab+c", (req, res) => {
//     res.send("Hello get1 call");
// });

// app.post("/user", (req, res) => {
//     res.send("Hello post call");
//     // res.send(users);
// });

// app.delete("/user", (req, res) => {
//     res.send("Hello delete call");
//     // res.send(users);
// });

// app.post("/user", (req, res) => {
//     res.send(users)
// });

// app.use("/test", (req, res) => { res.send(users) });

app.get("/user", async (req, res) => {

    const userEmail = req.body.emailId;

    try {
        const user = await User.findOne({ emailId: userEmail });
        if (user.length === 0) {
            res.status(404).send("User not found");
        }
        else
            res.send(user);
    }
    catch (err) {
        res.status(400).send("Samething went wrong");
    }
});

app.delete("/user", async (req, res) => {

    const userId = req.body.userId;

    try {
        await User.findByIdAndDelete(userId);
        res.send("User deleted successfully");
    }
    catch (err) {
        res.status(400).send("Samething went wrong");
    }
});

app.patch("/user/:userId", async (req, res) => {

    const userId = req.params?.userId;
    const data = req.body;

    try {
        const ALLOWED_UPDATES = ["photoUrl", "about", "gender", "age", "skills"];
        const isUpdateAllowed = Object.keys(data).every((k) =>
            ALLOWED_UPDATES.includes(k));
        if (!isUpdateAllowed) {
            throw new Error("Update not allowed");
        }
        if (data?.skills.length > 10) {
            throw new Error("Skills can't be more than 10");
        }
        const user = await User.findByIdAndUpdate({ _id: userId }, data, { returnDocument: "after", runValidators: true });
        console.log(user);
        res.send("User deleted successfully");
    }
    catch (err) {
        res.status(400).send("UPDATE FAILED" + err.message);
    }
});

app.get("/feed", async (req, res) => {

    try {
        const user = await User.find({});
        if (user.length === 0) {
            res.status(404).send("User not found");
        }
        else
            res.send(user);
    }
    catch (err) {
        res.status(400).send("Samething went wrong");
    }
});

app.listen(3000, () => { console.log("server is succesfully listenong to port 3000..."); });