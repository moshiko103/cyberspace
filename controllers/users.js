const User = require('../models/users');
const bcrypt = require('bcryptjs');

exports.saveUser = (req, res, next) => {
    const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const optionalText = (value) => typeof value === 'string' && value.trim() ? value.trim() : null;
    const fName = optionalText(req.body.fName);
    const lName = optionalText(req.body.lName);
    const email = optionalText(req.body.email);
    const phoneNumber = optionalText(req.body.phoneNumber);
    const birthday = optionalText(req.body.birthday);
    const profession = optionalText(req.body.profession);
    const is_instructor = req.body.is_instructor === "on" ? 1 : 0;

    if (!username || username.trim().length < 3 || username.length > 45 || !password || password.length < 8 || password.length > 72) {
        return res.status(400).render('index', { error: 'שם משתמש חייב להכיל לפחות 3 תווים והסיסמה לפחות 8 תווים.' });
    }
    const experience = optionalText(req.body.experience);

    // Check if the username already exists
    User.getByName(username)
        .then((resUserByName) => {
            if (resUserByName[0][0]) {
                // If the user with this username already exists, show an error
                return res.render('index', { error: 'שם משתמש כזה כבר קיים, בחר שם משתמש אחר' });
            }

            // If no user is found, hash the password and proceed to save
            return bcrypt.hash(password, 12)
                .then(hashedPassword => {
                    const newUser = new User(username, hashedPassword, fName, lName, email, phoneNumber, birthday, profession, is_instructor, experience); // Assuming null for userId
                    return newUser.save();
                })
                .then(({ userId, isInstructor }) => {
                    // Redirect to home after saving the user
                    req.session.regenerate((sessionError) => {
                        if (sessionError) return next(sessionError);
                        req.session.isLoggedIn = true;
                        req.session.user = username;
                        req.session.userID = userId;
                        req.session.isInstructor = isInstructor;
                        req.session.save((saveError) => {
                            if (saveError) return next(saveError);
                            res.redirect('/homepage');
                        });
                    });
                });
        })
        .catch(err => {
            console.error('Registration failed:', err.message);
            // Optionally handle errors with a custom response
            res.status(500).send('An error occurred');
        });
};



exports.login = (req, res, next) => {
    const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
    const password = req.body.password;
    if (!username || !password) {
        return res.status(400).render('index', { error: 'פרטי התחברות לא נכונים!' });
    }

    User.getByName(username)
        .then((resUser) => {
            if (!resUser[0][0]) {
                return res.render('index', { error: 'פרטי התחברות לא נכונים!' });
            }
            return bcrypt.compare(password, resUser[0][0].password)
                .then(doMatch => {
                    if (doMatch) {
                        req.session.regenerate((sessionError) => {
                            if (sessionError) return next(sessionError);
                            req.session.isLoggedIn = true;
                            req.session.user = username;
                            req.session.userID = resUser[0][0].id;
                            req.session.isInstructor = resUser[0][0].is_instructor;
                            req.session.save((saveError) => {
                                if (saveError) return next(saveError);
                                res.redirect('/homepage');
                            });
                        });
                    } else {
                        return res.render('index', { error: 'פרטי התחברות לא נכונים!' });
                    }
                })
        })
        .catch(err => {
            console.error('Login failed:', err.message);
            return res.render('index', { error: 'An error occurred during login' });
        });
};

exports.logout = (req, res, next) => {
    req.session.destroy(err => {
        if (err) return next(err);
        res.clearCookie('cyberspace.sid');
        res.redirect('/');
    });

}