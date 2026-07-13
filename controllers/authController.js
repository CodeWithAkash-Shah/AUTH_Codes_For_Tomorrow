const User = require('../models/Users')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const accessTokenGenerate = (userId) => {
   return jwt.sign({ userId }, process.env.ACCESS_TOKEN, {expiresIn:'1m'})
}

const refreshTokenGenerate = (userId) => {
    return jwt.sign({ userId }, process.env.REFRESH_TOKEN, {expiresIn:'7d'})
}


exports.registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(404).json({ message: "Please provide email and pass" })
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exist" })
        const hashpassword = await bcrypt.hash(password,10)
        const user = await User.create({ email, password: hashpassword })
        res.status(201).json({
            message: "User created Successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            error: error.message
        })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(404).json({ message: "Please provide email and pass" })
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not exist" })
        const matchpass = await bcrypt.compare(password, user.password)
        if (!matchpass) return res.status(401).json({ message: "Invalid Credentials" })

        const acccessToken = accessTokenGenerate(user._id)
        const refreshToken = refreshTokenGenerate(user._id)
        console.log(acccessToken, refreshToken, "token")
        user.refreshTokens.push(refreshToken)

        await user.save();
        res.json({
            acccessToken,
            refreshToken
        })
    } catch (error) {
        console.error("Errro in creating user", error)
    }
}

exports.refreshToken = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(401).json({ message: "Token not provided" })
        jwt.verify(token, process.env.REFRESH_TOKEN, async (err, payload) => {
            if (err) return res.status(401).json({ message: "Token Expired" })
                console.log("payload", payload)
            console.log("token", process.env.REFRESH_TOKEN, token)
            const user = await User.findById(payload.userId)
            if (!user || !user.refreshTokens.includes(token)) return res.status(401).json({ message: "wrong token" })
            const newToken = accessTokenGenerate(user.id)
            res.json({ accessToken: newToken })
        })
    } catch (error) {
        return res.status(500).json({
            error: error
        })
    }
}