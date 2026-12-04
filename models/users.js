const db = require('../util/database');

module.exports = class Users {
    constructor(username, password, fName, lName, email, phoneNumber, birthday, profession, is_instructor, experience) {
        this.username = username;
        this.password = password;
        this.fName = fName;
        this.lName = lName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.joinIn = new Date();
        this.birthday = birthday;
        this.profession = profession;
        this.is_instructor = is_instructor;
        this.experience = experience;
    }
    
    save() {
        return db.execute('INSERT INTO users (`username`,`password`,`fName`,`lName`,`email`,`phoneNumber`,`joinIn`,`birthday`,`profession`,`is_instructor`,`experience`) VALUES (?,?,?,?,?,?,?,?,?,?,?)', [this.username, this.password, this.fName, this.lName, this.email, this.phoneNumber, this.joinIn, this.birthday, this.profession, this.is_instructor, this.experience])
        .then(([result]) => {
            // להחזיר את ה-ID שנוצר וגם את ערך ה-is_instructor
            return db.execute('SELECT is_instructor FROM users WHERE id = ?', [result.insertId])
                .then(([user]) => {
                    return { userId: result.insertId, isInstructor: user[0].is_instructor };
                });
        });
    }
    static getAll() {
        return db.execute('SELECT * FROM users;');
    }
    static getByName(username) {
        return db.execute('select * from users where username=?', [username]);
    }

}