 import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: "user" | "admin";
  };
}

const auth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Authorization Header
    const authHeader = req.headers.authorization;

    console.log("================================");
    console.log("Authorization Header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    // Extract Token
    const token = authHeader.split(" ")[1];
    console.log("Token:", token);

    // JWT Secret
    const secret = process.env.JWT_SECRET;
    console.log("JWT Secret:", secret);

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    // Verify Token
    const decoded = jwt.verify(token, secret) as JwtPayload;

    console.log("Decoded Token:", decoded);

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    console.error("JWT Verify Error:", error);

    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default auth;