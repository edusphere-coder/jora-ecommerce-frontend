import { Router } from "express";

import {
  login,
  logout,
  me,
  register,
  verifyEmail,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";
import { loginValidation, registerValidation } from "../utils/validators.js";

const router = Router();

router.post("/register", registerValidation, register);
router.post("/verify", verifyEmail);
router.post("/login", loginValidation, login);
router.get("/me", requireAuth, me);
router.post("/logout", logout);

export default router;
