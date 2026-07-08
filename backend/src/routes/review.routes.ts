 import { Router } from "express";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import { reviewValidator } from "../validators/review.validator.js";

import {
  createReview,
  getAllReviews,
  getAdminReviews,
  approveReview,
  deleteReview,
} from "../controllers/review.controller.js";

const router = Router();

// Public
router.get("/", getAllReviews);
router.post("/", auth, createReview);

// User
router.post("/", auth, createReview);

// Admin
router.get("/admin", auth, admin, getAdminReviews);
router.put("/:id/approve", auth, admin, approveReview);
router.delete("/:id", auth, admin, deleteReview);

export default router;