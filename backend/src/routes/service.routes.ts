 import { Router } from "express";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

import {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";

const router = Router();

// Public Routes
router.get("/", getAllServices);
router.get("/:id", getServiceById);

// Admin Routes
router.post("/", auth, admin, createService);
router.put("/:id", auth, admin, updateService);
router.delete("/:id", auth, admin, deleteService);

export default router;