 import { Router } from "express";

import {
  createPortfolio,
  getAllPortfolio,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio,
} from "../controllers/portfolio.controller.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import upload from "../middleware/upload.js";

const router = Router();

// Public Routes
router.get("/", getAllPortfolio);
router.get("/:id", getPortfolioById);

// Admin Routes
router.post(
  "/",
  auth,
  admin,
  upload.single("image"),
  createPortfolio
);

router.put("/:id", auth, admin, updatePortfolio);

router.delete("/:id", auth, admin, deletePortfolio);

export default router;