const Survey = require('../models/surveys');

exports.submitSurvey = async (req, res, next) => {
    const surveyId = Number(req.body.surveyId);
    const answer = req.body.answer;
    if (!Number.isSafeInteger(surveyId) || surveyId < 1) {
        return res.status(400).send('סקר לא תקין.');
    }
    try {
        await Survey.saveVote(surveyId, req.session.user, answer);
        res.redirect('/cyber_atack');
    } catch (err) {
        if (err.code === 'ALREADY_VOTED') return res.redirect('/cyber_atack');
        if (err.message === 'SURVEY_NOT_FOUND') return res.status(404).send('הסקר לא נמצא.');
        next(err);
    }
};

exports.getSurveys = async (req) => {
    const [surveys] = await Survey.getAllWithVotes(req.session.user);
    return surveys;
};
