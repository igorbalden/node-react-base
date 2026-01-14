import { User } from "../../models/user";
import jwt from "jsonwebtoken";
import config from "../../config/config";

export function createToken(user: User) {
  return jwt.sign(
    { id: user.id, email: user.email },
    config.jwtSecret as string,
    {expiresIn: 86400},
  );
}