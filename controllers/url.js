const shortid = require("shortid");
const URL = require("../models/url");

async function handlegenerateShortUrl(req, res) {
    const body = req.body || {};
    if(!body.url) return res.status(400).json({error: "URL is required in JSON body"});
    const shortID = shortid();
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy: req.user._id,
    });
    const shortUrl = `${req.protocol}://${req.get("host")}/url/${shortID}`;
    if (req.headers["content-type"] && req.headers["content-type"].includes("application/json")) {
        return res.json({ id: shortID, shortUrl });
    }
    return res.render("home", { id: shortID, shortUrl });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId})
    return res.json({
        totalClicks: result.visitHistory.length, 
        analytics : result.visitHistory});
}

module.exports = {
    handlegenerateShortUrl,
    handleGetAnalytics
}