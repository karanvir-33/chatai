const { getOpenAPIResponse } = require('../services/openaiService');
const { ThreadModel } = require('../models/ThreadModel');
const crypto = require('crypto');
const { ExpressError } = require('../utils/ExpressError');

module.exports.showIndex = async (req, res) => {
    let threads = await ThreadModel.find({ userId: req.user._id }).sort({ updatedAt: -1 });

    threads = threads.map((thread) => {
        return {
            threadId: thread.threadId,
            title: thread.title,
            messages: (thread.messages ?? []).map((message) => {
                return {
                    role: message.role,
                    content: message.content
                };
            }),
        }
    });

    return res.status(200).json({ response: threads });
};

module.exports.showThread = async (req, res) => {
    let { thread } = req;

    thread = (thread.messages ?? []).map((message) => {
        return {
            role: message.role,
            content: message.content
        };
    });

    return res.status(200).json({ response: thread });
};

module.exports.deleteThread = async (req, res) => {
    const { thread } = req;

    await thread.deleteOne();

    return res.status(200).json({ response: "The requested thread has been deleted!" })
};

module.exports.createChat = async (req, res) => {
    let { threadId, message } = req.body;
    const userId = req.user._id;

    if (threadId) {
        const existingThread = await ThreadModel.findOne({ threadId, userId });

        if (!existingThread) {
            throw new ExpressError(404, "The requested thread doesn't exist!");
        }

        const response = await getOpenAPIResponse(message);

        existingThread.messages.push(
            { content: message, role: "user" },
            { content: response, role: "assistant" }
        );

        await existingThread.save();
        return res.status(200).json({ response });
    }

    const response = await getOpenAPIResponse(message);
    let title = message.trim();
    title = title[0].toUpperCase() + title.slice(1, 25).toLowerCase();
    const newThreadId = crypto.randomUUID();

    const thread = new ThreadModel({
        userId,
        threadId: newThreadId,
        title,
        messages: [
            { content: message, role: "user" },
            { content: response, role: "assistant" },
        ],
    });

    await thread.save();

    return res.status(200).json({ response });
};
