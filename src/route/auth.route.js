import express from "express";
import { renderRegister, renderLogin ,registerController, loginController, renderProfile, updateProfileController, changePasswordController, logoutController } from "../controller/auth.controller.js";
import { loginValidator, registerValidator } from "../validator/validator.js";
import { authMiddleware, validate } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
// import 


const router  = express.Router()


router.get('/register', renderRegister)
router.get('/login', renderLogin)
router.get('/profile', authMiddleware, renderProfile)




router.post('/register',upload.single('profilePic') ,validate(registerValidator) , registerController)
router.post('/login',validate(loginValidator), loginController)
router.get('/logout', logoutController);
router.post('/profile/update', authMiddleware,upload.single('profilePic') ,updateProfileController)
router.post('/changePassword',authMiddleware ,changePasswordController)

export default router;