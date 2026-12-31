const { Schema } = require('mongoose');

const MessageSchema = new Schema(
    {
        content: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            enum: ["assistant", "user"],
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = { MessageSchema };
