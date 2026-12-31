const { ExpressError } = require('../utils/ExpressError');

const createValidator = (property) => (joiSchema) => {
    return (req, res, next) => {
        const { error, value } = joiSchema.validate(req[property]);

        if (error) {
            return next(new ExpressError(400, error.details[0].message));
        }

        req[property] = value;

        return next();
    }
};

module.exports.validateBody = createValidator('body');
module.exports.validateParams = createValidator('params');
