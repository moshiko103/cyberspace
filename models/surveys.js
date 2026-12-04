const db = require('../util/database');
const ALLOWED_ANSWERS = new Set(['ans1Counter', 'ans2Counter', 'ans3Counter', 'ans4Counter']);

module.exports = class Survey {
    static getAll() { return db.execute('SELECT * FROM surveys'); }

    static saveVote(surveyId, username, answerColumn) {
        if (!ALLOWED_ANSWERS.has(answerColumn)) {
            return Promise.reject(new Error('Invalid survey answer option.'));
        }

        const selectedAnswer = Number(answerColumn.match(/^ans([1-4])Counter$/)[1]);

        return db.getConnection().then(async (connection) => {
            try {
                await connection.beginTransaction();
                const [existing] = await connection.execute(
                    'SELECT 1 FROM survey_votes WHERE surveyID = ? AND username = ? LIMIT 1 FOR UPDATE',
                    [surveyId, username]
                );
                if (existing.length) {
                    const error = new Error('ALREADY_VOTED');
                    error.code = 'ALREADY_VOTED';
                    throw error;
                }
                const [survey] = await connection.execute('SELECT surveyID FROM surveys WHERE surveyID = ? FOR UPDATE', [surveyId]);
                if (!survey.length) throw new Error('SURVEY_NOT_FOUND');
                await connection.execute('INSERT INTO survey_votes (surveyID, username, selectedAnswer) VALUES (?, ?, ?)', [surveyId, username, selectedAnswer]);
                await connection.execute(`UPDATE surveys SET ${answerColumn} = ${answerColumn} + 1 WHERE surveyID = ?`, [surveyId]);
                await connection.commit();
            } catch (error) {
                await connection.rollback();
                throw error;
            } finally {
                connection.release();
            }
        });
    }

    static getAllWithVotes(username) {
        return db.execute(`
            SELECT s.*,
                   (SELECT COUNT(*) FROM survey_votes sv WHERE sv.surveyID = s.surveyID AND sv.username = ?) AS hasVoted,
                   (SELECT sv.selectedAnswer FROM survey_votes sv WHERE sv.surveyID = s.surveyID AND sv.username = ? LIMIT 1) AS selectedAnswer
            FROM surveys s
        `, [username, username]);
    }
};
