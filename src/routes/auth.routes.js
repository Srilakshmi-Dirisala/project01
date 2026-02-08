var express = require('express');
const { loginController, registerController, forgetPasswordController, resetPasswordController } = require('../controller/auth.controller');
var router = express.Router();

router.post('/register', registerController);
router.post('/login', loginController);

router.post('/forgetPassword', forgetPasswordController)
router.post('/resetPassword', resetPasswordController)
module.exports = router