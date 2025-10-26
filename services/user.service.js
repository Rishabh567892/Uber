import userModel from "../models/user.model.js";

export const isExistingUser = async ({ email, id, allowPassword = false }) => {
  try {
    let existingUser;

    if (email) existingUser = await userModel.findOne({ email }).select(allowPassword && '+password');
    else if (id) existingUser = await userModel.findById(id).select(allowPassword && '+password');

    return existingUser;

  } catch (error) {
    throw new Error('Something went wrong while verifing user')
  }

}

export const createUser = async ({ firstname, lastname, email, password }) => {

  if (!firstname || !email || !password) return { success: false, message: 'All fields needed' }

  // verifies if user already exists
  const existingUser = await isExistingUser(email);

  if (existingUser) return { success: false, message: 'This email is already in use, use another email' }

  // creates a new user
  try {

    const user = userModel.create({
      username: {
        firstname,
        lastname
      },
      email,
      password
    })

    const token = user.generateAuthToken();

    return { success: true, message: 'You are registered', user, token };

  } catch (error) {
    return { success: false, message: 'Something went wrong while creating user' }
  }
}