const {getUser} = require("../service/auth");

function checkForAuthentication(req, res, next) {
    req.user = null;

    const authorizationHeaderValue = req.headers["authorization"];
    let token = null;

    if (authorizationHeaderValue && authorizationHeaderValue.startsWith("Bearer ")) {
        token = authorizationHeaderValue.split("Bearer ")[1];
    } else if (req.cookies && req.cookies.uid) {
        token = req.cookies.uid;
    }

    if (!token) {
        return next();
    }

    const user = getUser(token);
    req.user = user;
    return next();
}

function restrictTo(roles = [   ]) {
    return function (req, res, next) {
        if (!req.user) {
            return res.redirect("/login");}

        if(!roles.includes(req.user.role)) {
            return res.end("Unauthorized");
        }

        return next();
}

}

module.exports = {
    checkForAuthentication,
    restrictTo,
}