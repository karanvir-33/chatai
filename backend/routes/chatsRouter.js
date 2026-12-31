const express = require('express');
const ChatController = require('../controllers/ChatController');

const { wrapAsync } = require('../utils/wrapAsync');
const { isLoggedIn, isOwner } = require('../middlewares/auth');
const { validateBody, validateParams } = require('../middlewares/validate.js');
const { JoiChatSchema, JoiThreadIdSchema } = require('../joiSchemas/JoiThreadSchema.js');

const router = express.Router();

router.get("/thread", isLoggedIn, wrapAsync(ChatController.showIndex));

router.route("/thread/:threadId")
    .get(isLoggedIn, validateParams(JoiThreadIdSchema), isOwner, wrapAsync(ChatController.showThread))
    .delete(isLoggedIn, validateParams(JoiThreadIdSchema), isOwner, wrapAsync(ChatController.deleteThread));

router.post("/chat", isLoggedIn, validateBody(JoiChatSchema), wrapAsync(ChatController.createChat));

module.exports = router;
