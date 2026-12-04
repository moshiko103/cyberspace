const db = require('../util/database');

module.exports = class Course {
    constructor(name, description, creatorName, difficulty, price) {
        this.name = name;
        this.description = description;
        this.createdAt = new Date();
        this.creatorName = creatorName;
        this.difficulty = difficulty;
        this.price = price;
    }

    save() {
        return db.execute(
            'INSERT INTO courses (name, description, createdAt, creatorName, difficulty, price) VALUES (?, ?, ?, ?, ?, ?)',
            [this.name, this.description, this.createdAt, this.creatorName, this.difficulty, this.price]
        );
    }

    static getAll() { return db.execute('SELECT * FROM courses'); }

    static registerToCourse(courseID, userID) {
        return db.execute('INSERT INTO course_registrations (courseID, userID) VALUES (?, ?)', [courseID, userID])
            .then(() => db.execute('UPDATE courses SET numOfSubs = numOfSubs + 1 WHERE courseID = ?', [courseID]));
    }

    static isRegistered(courseID, userID) {
        return db.execute('SELECT 1 FROM course_registrations WHERE courseID = ? AND userID = ? LIMIT 1', [courseID, userID])
            .then(([rows]) => rows.length > 0);
    }

    static rateCourse(courseID, userID, rating) {
        return db.execute('INSERT INTO course_ratings (courseID, userID, rating) VALUES (?, ?, ?)', [courseID, userID, rating]);
    }

    static hasRated(courseID, userID) {
        return db.execute('SELECT 1 FROM course_ratings WHERE courseID = ? AND userID = ? LIMIT 1', [courseID, userID])
            .then(([rows]) => rows.length > 0);
    }

    static getUserCourses(userID) {
        return db.execute('SELECT courseID FROM course_registrations WHERE userID = ?', [userID]);
    }

    static getUserRatings(userID) {
        return db.execute('SELECT courseID, rating FROM course_ratings WHERE userID = ?', [userID]);
    }

    static updateCourseRating(courseID) {
        return db.execute('SELECT AVG(rating) AS averageRating FROM course_ratings WHERE courseID = ?', [courseID])
            .then(([rows]) => db.execute('UPDATE courses SET rate = ? WHERE courseID = ?', [rows[0].averageRating, courseID]));
    }
};
