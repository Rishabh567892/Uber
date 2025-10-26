import captainModel from "../models/captain.model";


export const isExistingCaptain = async ({ email, id, allowPassword = false }) => {
  try {
    let existingCaptain;

    if (email) existingCaptain = await captainModel.findOne({ email }).select(allowPassword && '+password');
    else if (id) existingCaptain = await captainModel.findById(id).select(allowPassword && '+password');

    return existingCaptain;

  } catch (error) {
    throw new Error('Something went wrong while verifing user')
  }

}

export const createCaptain = async ({
  firstname, lastname, email, password,
  color, plate, capacity, vehicleType
}) => {
  if (!firstname || !lastname || !email || !password || !color || !plate || !capacity || !vehicleType) {
    return { status: 400, success: false, message: 'All fields needed' }
  }

  const existingCaptain = await isExistingCaptain({ email: email });

  if (existingCaptain) return { status: 400, success: false, message: 'This email is already in use, use another email' }

  try {

    const captain = captainModel.create({
      fullname: {
        firstname,
        lastname
      },
      email,
      password,
      vehicle: {
        color,
        plate,
        capacity,
        vehicleType
      }
    })

    const token = captain.generateAuthToken();

    return { status: 201, success: true, message: 'You are registered', captain, token };

  } catch (error) {
    return { status: 400, success: false, message: 'Something went wrong while creating user' }
  }

}