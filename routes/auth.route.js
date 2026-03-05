const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const authConfig = require("../configs/authConfig");
router.post("/login", (req, res) => {
const { username, password } = req.body;
if (username !== authConfig.ADMIN_USERNAME ||
password !== authConfig.ADMIN_PASSWORD
) {
return res.status(401).json({ message: "Invalid credentials" });
}
const token = jwt.sign(
{
username: authConfig.ADMIN_USERNAME,
role: "admin"
},
authConfig.JWT_SECRET,
{ expiresIn: "7d" }
);
res.json({ token });
});
module.exports = router;