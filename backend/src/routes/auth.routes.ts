 import { Router } from "express";

import { register, login, me, logout } from "../controllers/auth.controller.js";
import auth from "../middleware/auth.js";
import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validator.js";

const router = Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/me", auth, me);
router.post("/logout", auth, logout);

export default router;