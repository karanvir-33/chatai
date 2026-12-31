class ExpressError extends Error {
    constructor(statusCode, message) {
        super();
        this.message = message;
        this.statusCode = statusCode;
        this.customMsg = message;
    }
};

module.exports = { ExpressError };
