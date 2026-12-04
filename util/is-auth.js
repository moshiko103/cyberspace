module.exports = (req, res, next) => {
    if (!req.session || !req.session.isLoggedIn || !req.session.userID) {
        return res.redirect('/');
    }
    next();
};
