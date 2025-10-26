import jwt from "jsonwebtoken"
import { isExistingUser } from "../services/user.service.js";
import blackListTokenModel from "./blackListToken.model.js";

export default (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized'
    })
  }

  try {
    const isBlackListed = blackListTokenModel.findOne({ token })

    if (isBlackListed) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      })
    }

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Something went wrong'
    })
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const existingUser = isExistingUser({ id: decode._id })

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: 'Unauthorized'
      })
    }

    req.token = decode;

    return next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized'
    })
  }

}