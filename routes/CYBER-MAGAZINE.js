const express = require('express');
const router = express.Router();
const path = require('path');
const commentController = require('../controllers/comments')
const surveyController = require('../controllers/surveys')
const courseController = require('../controllers/courses')
const isAuth = require("../util/is-auth.js");
const isInstructor = require("../util/is-instructor.js");

router.use(express.urlencoded({ extended: false }));

router.post('/save-comment', isAuth, commentController.saveComment);
router.post('/edit-comment/:commentId', isAuth, commentController.editComment);
router.post('/submit-survey', isAuth, surveyController.submitSurvey);

router.post('/publish-course', isInstructor, (req, res, next) => {
    req.body.creatorName = req.session.user;
    courseController.addCourse(req, res, next);
});
router.post('/register-course/:courseID', isAuth, (req, res, next) => {
    const courseID = req.params.courseID;
    const userID = req.session.userID;
    if (!/^\d+$/.test(courseID)) return res.status(400).send('מספר קורס לא תקין.');
    courseController.isRegistered(courseID, userID)
        .then((alreadyRegistered) => {
            if (alreadyRegistered) return false;
            return courseController.registerToCourse(courseID, userID);
        })
        .then(() => res.redirect('/cyberspace'))
        .catch(next);

});

router.post('/rate-course/:courseID', isAuth, (req, res, next) => {
    const courseID = req.params.courseID;
    const userID = req.session.userID;
    const rating = Number(req.body.rating);
    if (!/^\d+$/.test(courseID) || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).send('דירוג לא תקין.');
    }
    courseController.isRegistered(courseID, userID)
        .then((isRegistered) => {
            if (!isRegistered) return res.status(403).send('יש להירשם לקורס לפני דירוגו.');
            return courseController.hasRated(courseID, userID).then((alreadyRated) => {
                if (alreadyRated) return false;
                return courseController.rateCourse(courseID, userID, rating)
                    .then(() => courseController.updateCourseRating(courseID));
            });
        })
        .then((result) => {
            if (!res.headersSent) res.redirect('/cyberspace');
        })
        .catch(next);
});

router.get('/homepage', isAuth, (req, res, next) => { res.render('homepage', { activePage: 'homepage', user: req.session.user }); });

router.get('/cyberspace', isAuth, (req, res, next) => {
    const sessionUser = req.session.user || null;
    const isInstructor = req.session.isInstructor;

    Promise.all([
        courseController.getCourses(),
        courseController.getUserCourses(req),
        courseController.getUserRatings(req)
    ])
        .then(([courses, userCourses, userRatings]) => {
            const ratingsMap = {};
            userRatings.forEach(rating => {
                ratingsMap[rating.courseID] = rating.rating;
            });

            // הוספת הדירוג לכל קורס
            courses.forEach(course => {
                course.userRating = ratingsMap[course.courseID] || null;
            });

            res.render('cyberspace', {
                user: sessionUser,
                activePage: 'cyberspace',
                courses: courses,
                userCourses: userCourses,
                isInstructor: isInstructor

            });
        })
        .catch((err) => {
            console.error(err);
            res.status(500).render('error', { error: err });
        });
});

router.get('/cyberchat', isAuth, (req, res, next) => {
    const sessionUser = req.session.user || null;
    const isInstructor = req.session.isInstructor;

    commentController.getComments()
        .then((comments) => {
            res.render('cyberchat', {
                user: sessionUser,
                isInstructor: isInstructor,
                activePage: 'cyberchat',
                comments: comments // Pass the comments to the template
            });
        })
        .catch((err) => {
            console.error(err);
            res.status(500).render('error', { error: err });
        });
});

router.get('/cyber_atack', isAuth, (req, res, next) => {

    surveyController.getSurveys(req)
        .then((surveys) => {
            res.render('cyber_atack', {
                activePage: 'cyber_atack',
                surveys: surveys, // Pass the surveys to the template
                user: req.session.user
            });
        })
        .catch((err) => {
            console.error(err);
            res.status(500).render('error', { error: err });
        });
});

router.use((req, res, next) => { res.status(404).sendFile(path.join(__dirname, '../views/page_not_found.html')) });

module.exports = router;