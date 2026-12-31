const { ExpressError } = require('../utils/ExpressError');
const { ThreadModel } = require('../models/ThreadModel');
const jwt = require('jsonwebtoken');
const { UserModel } = require('../models/UserModel');

module.exports.isLoggedIn = async (req, res, next) => {
    try {
        const accessToken = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if (!accessToken) {
            return next(new ExpressError(401, "You must be logged in to perform this action!"));
        }

        const decodedToken = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

        const user = await UserModel.findById(decodedToken?._id);

        if(!user)
        {
            return next(new ExpressError(401, "You must be logged in to perform this action!"));
        }

        req.user = user;

        return next();
    }
    catch (err) {
        return next(err);
    }
};

module.exports.isOwner = async (req, res, next) => {
    try {
        const { threadId } = req.params;

        const thread = await ThreadModel.findOne({ threadId });

        if (!thread || !thread.userId.equals(req.user._id)) {
            return next(new ExpressError(404, "The requested thread doesn't exist!"));
        }

        req.thread = thread;
        return next();
    }
    catch (err) {
        return next(err);
    }
};
