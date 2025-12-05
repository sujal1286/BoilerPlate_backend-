import { Request, Response } from "express";
import { User } from "@models/User";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"; // use .env

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.findAll();
  res.json(users);
};




export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({
        status: "false",
        statuscode: 409,
        message: "Email already exists",
      });
    }

    // Create user
    const newUser = await User.create({ name, email, password });

    // Remove password before returning
    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: safeUser,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};




export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  //  Find user
  const user = await User.findOne({ where: { email } });

  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
    });
  }

  //  Compare password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(400).json({
      status: "flase",
      statuscode: 400,
      message: err.message,
    });
  }

  //  Generate JWT (7 days)
  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  //  Set token in HTTP-only cookie
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    secure: false, 
    sameSite: "lax",
  });

  return res.status(200).json({
    status: "true",
    statuscode: 200,
    message: "Login successful",
    data: {user,token}
  });
};



export const logoutUser = (req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // true if using HTTPS
    sameSite: "lax",
  });

  return res.json({ message: "Logged out successfully" });
};
