const db = require('../util/database');

///////////////////     Comment      //////////////////////

module.exports = class Comment {
    constructor(name, text, isInstructor) {
        this.name = name;
        this.text = text;
        this.isInstructor = isInstructor; 
        this.status = "approved";
    }
    save() {
        return db.execute('INSERT INTO `comments` (`name`,`text`, `is_instructor`, `status`) VALUES (?, ?, ?, ?)', [this.name, this.text, this.isInstructor, this.status]);
    }

    static getAll() {
        return db.execute('SELECT * FROM `comments`');
    }

    static getByIdAndName(commentId, username) {
        return db.execute(
            'SELECT `id` FROM `comments` WHERE `id` = ? AND `name` = ? LIMIT 1',
            [commentId, username]
        );
    }

    static updateText(commentId, text, username) {
        return db.execute(
            'UPDATE `comments` SET `text` = ? WHERE `id` = ? AND `name` = ?',
            [text, commentId, username]
        );
    }

}

