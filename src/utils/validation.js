const validator = require('validator');

const validateSignUpData = (req) => {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !lastName) {
        throw new Error("Name is not valid");
    }
    else if (!validator.isEmail(emailId)) {
        throw new Error("Email is not valid");
    }
    else if (!validator.isStrongPassword(password)) {
        throw new Error("Please enter a strong Password");
    }
};

validateEditProfileData = (req) => {
    const fieldsToUpdate = ["firstName", "lastName", "about", "skills"];

    return Object.keys(req.body).every(field => fieldsToUpdate.includes(field));
}

module.exports = {
    validateSignUpData,
    validateEditProfileData
};