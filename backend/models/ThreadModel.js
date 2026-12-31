const { model } = require('mongoose');
const { ThreadSchema } = require('../schemas/ThreadSchema');

const ThreadModel = model("thread", ThreadSchema);

module.exports = { ThreadModel };
