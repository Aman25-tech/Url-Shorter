const {setUser} = require("../service/auth");
const User = require("../models/user");

async function handleUserSignup(req, res) {
    const {firstName, lastName, email, password, gender, jobTitle} = req.body;
    try {
        await User.create({
            firstName,
            lastName,
            email,
            password,
            gender,
            jobTitle,
        })
        return res.redirect("/");
    } catch (error) {
        if (error.code === 11000) {
            return res.render("signup", {error: "Email already exists. Please use a different email."});
        }
        return res.render("signup", {error: "Signup failed. Please try again."});
    }
}

async function handleUserLogin(req, res) {
    const {email, password} = req.body;
    const user = await User.findOne({
        email,
        password,
    })
    if(!user) {
        return res.render("login", {error: "Invalid credentials"});
    }

    const token = setUser(user);
    res.cookie("uid", token, {
        httpOnly: true,
        sameSite: "lax",
    });
    return res.redirect("/");
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
}