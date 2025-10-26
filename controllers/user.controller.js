import { validationResult } from "express-validator";
import userModel from "../models/user.model.js";
import { createUser, isExistingUser } from "../services/user.service.js";
import blackListTokenModel from "../middlewares/blackListToken.model.js";

export const registerUser = async (req, res) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

  const { firstname, lastname, email, password } = req.body;

  const hashPassword = await userModel.hashPassword(password);

  const response = await createUser({ firstname, lastname, email, password: hashPassword })

  res.cookie('token', token);

  return res.status(201).json(response);

}

export const loginUser = async (req, res) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

  const { email, password } = req.body;

  const existingUser = isExistingUser({email, allowPassword: true});

  const comparePassword = existingUser.comparePassword(password);

  if (!existingUser || !comparePassword) {
    return res.status(401).json({
      success: false,
      message: 'Email or Password is not correct'
    })
  }

  const token = existingUser.generateAuthToken();

  res.cookie('token', token)

  return res.status(200).json({
    success: true,
    message: 'You are logged in',
    token,
    existingUser
  })

}

export const logoutUser = async (req, res) => {
  const {token} = req;

  res.clearCookie('token')

  try {

    await blackListTokenModel.create({ token: token })

    return res.status(200).json({
      success: true,
      message: 'You logged-out'
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong'
    })
  }
}

export const getUserProfile = async (req, res) => {
  
  res.status(200).json({
    success: true,
    message: "",
    user: req.user
  })

}