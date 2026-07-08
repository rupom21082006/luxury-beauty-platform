import { body } from "express-validator";
import validate from "../middleware/validate.js";

export const reviewValidator = [
  body("service")
    .notEmpty()
    .withMessage("Service is required"),

  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),

  body("comment")
    .trim()
    .isLength({ min: 5, max: 500 })
    .withMessage("Comment must be between 5 and 500 characters"),

  validate,
];