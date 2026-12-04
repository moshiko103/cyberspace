const Comment = require('../models/comments');

exports.saveComment = async (req, res, next) => {
    try {
        const text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
        if (!text || text.length > 400) {
            return res.status(400).send('התגובה חייבת להכיל בין תו אחד ל־400 תווים.');
        }
        const comment = new Comment(req.session.user, text, Boolean(req.session.isInstructor));
        await comment.save();
        res.redirect('/cyberchat');
    } catch (err) {
        next(err);
    }
};

exports.getComments = async () => {
    const [rows] = await Comment.getAll();
    return rows;
};

exports.editComment = async (req, res, next) => {
    try {
        const commentId = Number(req.params.commentId);
        const text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
        if (!Number.isSafeInteger(commentId) || commentId < 1) {
            return res.status(400).send('תגובה לא תקינה.');
        }
        if (!text || text.length > 400) {
            return res.status(400).send('התגובה חייבת להכיל בין תו אחד ל־400 תווים.');
        }
        const [ownedComment] = await Comment.getByIdAndName(commentId, req.session.user);
        if (!ownedComment.length) {
            return res.status(404).send('התגובה לא נמצאה או שאינה שייכת למשתמש המחובר.');
        }
        await Comment.updateText(commentId, text, req.session.user);
        return res.redirect('/cyberchat');
    } catch (err) {
        next(err);
    }
};
