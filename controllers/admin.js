exports.runHomePage = (req, res, next) => {
    const sessionUser = req.session.user;


    if (sessionUser == undefined)
        return res.render('index', { user: '' });
    res.render('homepage', { user: sessionUser, activePage: 'homepage' });
}

