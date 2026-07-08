 import { Router } from "express";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
import { bookingValidator } from "../validators/booking.validator.js";

import {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
} from "../controllers/booking.controller.js";

const router = Router();

// User
router.post("/", auth, createBooking);
router.get("/my", auth, getMyBookings);
router.put("/cancel/:id", auth, cancelBooking);
router.post("/", auth, createBooking);

// Admin
router.get("/", auth, admin, getAllBookings);
router.put("/:id", auth, admin, updateBookingStatus);

export default router;