import express from 'express';
import { forgotPassword, loginUser, registerUser, resetPassword } from '../controller/authController.js';


const router = express.Router()


router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/forgotpassword', forgotPassword);
router.put('/resetpassword/:resettoken', resetPassword)


export default router;