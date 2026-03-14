require("dotenv").config();
const jwt = require("jsonwebtoken");

module.exports = async(payload)=>{
    const token = await jwt.sign(
        payload,
        process.env.TOKEN_SECRET,
        {expiresIn:"500m"}
    )

    return token;
}