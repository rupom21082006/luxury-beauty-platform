 import jwt, { Secret, SignOptions } from "jsonwebtoken";

interface TokenPayload {
  id: string;
  role: "user" | "admin";
}

const generateToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  const options: SignOptions = {
    expiresIn: "7d",
  };

  return jwt.sign(payload, secret as Secret, options);
};

export default generateToken;