const express = require("express");
const app = express();
const profileRouter = express.Router();
const User = require("../models/user");
const { userAuth } = require("../middlewares/auth");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const { validateEditProfileData } = require("../utils/validation");

// Router-level middleware
profileRouter.use(express.json());
profileRouter.use(cookieParser());

profileRouter.get("/profile", userAuth, async (req, res) => {
    try {
        const cookies = req.cookies;
        const { token } = cookies;

        if (!token) {
            throw new Error("Invalid Token");
        }

        const decodeMessage = await jwt.verify(token, "DEV@Tinder$790");
        const { _id } = decodeMessage;

        const user = await User.findById(_id);
        if (!user) {
            throw new Error("User does not exist");
        }
        else
            res.send(user);
    }
    catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {

    try {
        if (!validateEditProfileData(req)) {
            throw new Error("Invalid Edit Request");
        }

        const loggedInUser = req.user;
        Object.keys(req.body).forEach((key) => loggedInUser[key] = req.body[key]);

        await loggedInUser.save();

        res.json({
            message: `${loggedInUser.firstName}, your profile updated successfully`,
            data: loggedInUser
        });
    }
    catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }

});

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
    try {
        const user = req.user;
        const isPasswordValid = await user.validatePassword(req.body.currentPassword);

        if (!isPasswordValid) {
            throw new Error("Invalid Current Password");
        }

        const passwordHash = await bcrypt.hash(req.body.updatedPassword, 10);
        user.password = passwordHash;

        await user.save();

        res.send("Password Updated Successfully");
    } catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }
});

module.exports = profileRouter;
