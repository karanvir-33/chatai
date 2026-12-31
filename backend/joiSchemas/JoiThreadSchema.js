const Joi = require('joi');

const JoiChatSchema = Joi.object(
    {
        threadId: Joi.string().trim().optional().allow(null, ''),
        message: Joi
            .string()
            .trim()
            .required()
            .messages({
                "string.empty": "Input is required",
                "any.required": "Input is required",
            })
    }
);

const JoiThreadIdSchema = Joi.object(
    {
        threadId: Joi
            .string()
            .trim()
            .required()
            .messages(
                {
                    "string.empty": "Thread id is required",
                    "any.required": "Thread id is required",
                }
            )
    }
)

module.exports = { JoiChatSchema, JoiThreadIdSchema };
