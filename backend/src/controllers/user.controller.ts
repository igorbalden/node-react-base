import { Request, Response } from "express";
import { getUserRepository } from "../database";
import { createToken } from "../utils/createToken";
import { errorHandler, AppError } from "../utils/error-handling";

const pause = (n: number)=> {
  return new Promise((resolve, _)=> {
    setTimeout(()=> {
      resolve(true);
    }, n * 1000)
  });
}

export const signUp = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    if (!req.body.email || !req.body.password) {
      return res
        .status(400)
        .json({ error: "400: Please. Send your email and password" });
    }

    const userRepository = getUserRepository();
    const existingUser = await userRepository.findOne({ where: { email: req.body.email } });

    if (existingUser) {
      return res.status(400).json({ error: "400: The User already Exists" });
    }

    const newUser = userRepository.create(req.body);
    await userRepository.save(newUser);

    // Remove password from response
    const userWithoutPassword = { ...newUser };
    delete (userWithoutPassword as any).password;
    return res.status(201).json(userWithoutPassword);
  } catch (err) {
    errorHandler.handleError(
      new AppError('database-operation-error', 'Database operation failed', 500, false, err)
    );
    return res.status(500).json({ error: "500: Database operation failed" });
  }
};

export const login = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    await pause(1);
    if (!req.body.email || !req.body.password) {
      return res
        .status(400)
        .json({ error: "400: Please. Send your email and password" });
    }

    const userRepository = getUserRepository();
    const user = await userRepository.findOne({ where: { email: req.body.email } });

    if (!user) {
      return res.status(400).json({ error: "400: The User does not exist" });
    }

    const isMatch = await user.comparePassword(req.body.password);
    if (isMatch) {
      return res.status(200).json({ token: createToken(user) });
    }

    return res.status(400).json({
      error: "400: The email or password are incorrect"
    });
  } catch (err) {
    errorHandler.handleError(
      new AppError('database-operation-error', 'Database operation failed', 500, false, err)
    );
    return res.status(500).json({ error: "500: Database operation failed" });
  }
};
