 import { Router } from "express";
import auth from "../middleware/auth.js";
 import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
} from "../controllers/user.controller.js";
const router = Router();

 router.get("/profile", auth, getProfile);

router.put("/profile", auth, updateProfile);

router.put("/change-password", auth, changePassword);

router.delete("/delete-account", auth, deleteAccount);

export default router;