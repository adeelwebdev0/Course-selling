import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { signupSchema, loginSchema } from "../validator/userValidators.js";
export const signup = async (req, res) => {
  try {
    const validation = signupSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        errors: validation.error.issues.map((issue) => issue.message),
      });
    }

    const { firstName, lastName, email, password } = validation.data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        errors: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.log("Signup error:", error);

    return res.status(500).json({
      errors: "Signup failed",
    });
  }
};
export const login = async (req, res) => {
  try {
    // 1. Validate user data
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        errors: validation.error.issues.map(
          (issue) => issue.message
        ),
      });
    }

    const { email, password } = validation.data;

    // 2. Find existing user
    const existingUser = await User.findOne({ email: email });

    if (!existingUser) {
      return res.status(401).json({
        errors: "Invalid email or password",
      });
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        errors: "Invalid email or password",
      });
    }

    // 4. Login successful
    return res.status(200).json({
      message: "Login successful",
      user: {
        _id: existingUser._id,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
        email: existingUser.email,
      },
    });

  } catch (error) {
    console.log("Error in login:", error);

    return res.status(500).json({
      errors: "Login failed",
    });
  }
};