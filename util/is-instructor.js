module.exports = (req, res, next) => {
    if (!req.session || !req.session.isLoggedIn || !req.session.userID) {
        return res.redirect('/');
    }
    if (!req.session.isInstructor) {
        return res.status(403).send('אין לך הרשאה לפרסם קורסים.');
    }
    next();
};
