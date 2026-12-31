const { Schema } = require('mongoose');
const { MessageSchema } = require('./MessageSchema');

const ThreadSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: true,
        },
        threadId: {
            type: String,
            required: true,
            unique: true
        },
        title: {
            type: String,
            trim: true,
            default: "New Chat"
        },
        messages: {
            type: [MessageSchema], // Embedded Subdocument
        }
    },
    { timestamps: true }
);

ThreadSchema.index({threadId: -1, updatedAt: -1});

module.exports = { ThreadSchema };
