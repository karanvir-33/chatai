const jwt = require('jsonwebtoken');
const { UserModel } = require('../models/UserModel');
const { ExpressError } = require("../utils/ExpressError");

const isProduction = process.env.NODE_ENV === "production";

const baseCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax"
};

const accessTokenCookieOptions = {
    ...baseCookieOptions,
    maxAge: 15 * 60 * 1000 // 15 minutes
};

const refreshTokenCookieOptions = {
    ...baseCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

const genAccessAndRefreshTkn = async (userId) => {
    const user = await UserModel.findById(userId);

    if (!user) {
        throw new ExpressError(404, "User not found.");
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
};

module.exports.signup = async (req, res, next) => {
    // 1. Get user details
    const { username, email, password } = req.body;

    // 2. Check if user is already registered or not
    const existingUser = await UserModel.findOne({
        $or: [{ username }, { email }],
    });

    if (existingUser) {
        throw new ExpressError(400, "Please provide a different username or email.");
    }

    // 3. Register User
    const newUser = await UserModel.create({
        email,
        username,
        password
    });

    // const regUser = await UserModel.findById(newUser._id);
    // console.log(regUser);

    res.status(201).json({ message: "User registered successfully!" });
};

module.exports.login = async (req, res, next) => {
    // 1. User Details
    const { username, password } = req.body;

    // 2. Check if user exists or not
    const user = await UserModel.findOne({ username }).select("+password");
    // console.log(user);

    if (!user) {
        throw new ExpressError(400, "Invalid Credentials!");
    }

    // 3. Check password
    const success = await user.isPasswordCorrect(password);

    if (!success) {
        throw new ExpressError(400, "Invalid Credentials!");
    }

    // 4. Issue Access & Refresh Tokens
    const { accessToken, refreshToken } = await genAccessAndRefreshTkn(user._id);

    return res
        .status(200)
        .cookie("accessToken", accessToken, accessTokenCookieOptions)
        .cookie("refreshToken", refreshToken, refreshTokenCookieOptions)
        .json({ message: "User logged in successfully"});
};

module.exports.logout = async (req, res, next) => {
    await UserModel.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1
            }
        },
        {
            new: true
        }
    );

    return res
        .status(200)
        .clearCookie("accessToken", baseCookieOptions)
        .clearCookie("refreshToken", baseCookieOptions)
        .json({ message: "User logged out successfully"});
};

module.exports.checkSession = (req, res) => {
    return res.status(200).json({ username: req.user.username });
};

module.exports.renewAcessToken = async (req, res) => {
    const incomingRefreshToken = req.cookies?.refreshToken;

    if (!incomingRefreshToken) {
        throw new ExpressError(400, "Please login to perform this action.");
    }

    const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);

    const user = await UserModel.findById(decodedToken?._id).select("+refreshToken");

    if (!user) {
        throw new ExpressError(401, "Please login to perform this action.");
    }

    if (incomingRefreshToken !== user.refreshToken) {
        throw new ExpressError(401, "Please login to perform this action.");
    }

    const accessToken = user.generateAccessToken();

    return res
        .status(200)
        .cookie("accessToken", accessToken, accessTokenCookieOptions)
        .json({ message: "Access token renewed"});
};
