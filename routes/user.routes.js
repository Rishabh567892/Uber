import { Router } from "express"
const router = Router()
import { body } from "express-validator"
import { getUserProfile, loginUser, logoutUser, registerUser } from "../controllers/user.controller.js"
import authTokenMiddleware from "../middlewares/authToken.middleware.js"

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Invalid Email'),
    body('firstname').isLength({ min: 3 }).withMessage('First name must be at least 3 characters long'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  registerUser
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  loginUser
)

router.post(
  '/log-out',
  authTokenMiddleware,
  logoutUser
)

router.get(
  '/profile',
  authTokenMiddleware,
  getUserProfile
)

export default router;