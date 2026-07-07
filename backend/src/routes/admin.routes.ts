import { Router } from "express";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

import {
  getDashboard,
  getAllUsers,
  deleteUser,
} from "../controllers/admin.controller.js";

const router = Router();

router.get("/dashboard", auth, admin, getDashboard);

router.get("/users", auth, admin, getAllUsers);

router.delete("/users/:id", auth, admin, deleteUser);

export default router;