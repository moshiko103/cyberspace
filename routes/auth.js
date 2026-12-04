const express = require('express');
const router = express.Router();
const userController = require('../controllers/users')
const adminController = require('../controllers/admin');
router.use(express.urlencoded({ extended: false }));

router.post('/save-user', userController.saveUser);
router.post('/login', userController.login);
router.get('/logout', userController.logout);


router.get('/', (req, res, next) => {
    adminController.runHomePage(req, res, next);
});


module.exports = router;
