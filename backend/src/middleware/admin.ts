 import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.js";

const admin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return;
  }

  if (req.user.role !== "admin") {
    res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
    });
    return;
  }

  next();
};

export default admin;