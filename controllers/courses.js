const Course = require('../models/courses');

///////////////////     Course      //////////////////////

exports.addCourse = (req, res, next) => {
    const { name, description, difficulty } = req.body;
    const price = Number(req.body.price);
    const allowedDifficulties = new Set(['מתחילים', 'בינוני', 'מתקדמים']);

    if (typeof name !== 'string' || !name.trim() || name.trim().length > 45 ||
        typeof description !== 'string' || !description.trim() || description.trim().length > 200 ||
        !allowedDifficulties.has(difficulty) || !Number.isFinite(price) || price < 0 || price > 100000) {
        return res.status(400).send('פרטי הקורס אינם תקינים.');
    }

    const course = new Course(name.trim(), description.trim(), req.session.user, difficulty, price);
    course.save()
        .then(() => res.redirect('/cyberspace'))
        .catch(next);
};

exports.getCourses = (req, res, next) => {
    return Course.getAll()
        .then((rows) => {
            return rows[0];
        })
        .catch((err) => {
            throw err;
        });

};


exports.registerToCourse = (courseID, userID) => Course.registerToCourse(courseID, userID);
exports.isRegistered = (courseID, userID) => Course.isRegistered(courseID, userID);
exports.hasRated = (courseID, userID) => Course.hasRated(courseID, userID);

exports.rateCourse = (courseID, userID, rating) => {
    return Course.rateCourse(courseID, userID, rating);
};

exports.getUserRatings = (req) => {
    const userID = req.session.userID;

    return Course.getUserRatings(userID)
        .then((rows) => {
            return rows[0];
        })
        .catch((err) => {
            console.error("Error fetching user ratings:", err.message);
            return [];
        });
};

exports.updateCourseRating = (courseID) => {
    return Course.updateCourseRating(courseID)
        .then((rows) => {
            return rows[0];
        })
        .catch((err) => {
            throw err;
        });
};

exports.getUserCourses = (req, res, next) => {
    const userID = req.session.userID;

    return Course.getUserCourses(userID)
        .then((rows) => {
            return rows[0];
        })
        .catch((err) => {
            throw err;
        });
};

