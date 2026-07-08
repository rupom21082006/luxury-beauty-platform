 import { Request, Response } from "express";
import Booking from "../models/Booking.js";
import Service from "../models/Service.js";
import { AuthRequest } from "../middleware/auth.js";

// ================= CREATE BOOKING =================

export const createBooking = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      service,
      fullName,
      phone,
      email,
      bookingDate,
      bookingTime,
      notes,
    } = req.body;

    // Check Service
    const serviceExists = await Service.findById(service);

    if (!serviceExists) {
      res.status(404).json({
        success: false,
        message: "Service not found",
      });
      return;
    }

    // Check if time slot is already booked
    const alreadyBooked = await Booking.findOne({
      bookingDate,
      bookingTime,
      status: {
        $in: ["Pending", "Approved"],
      },
    });

    if (alreadyBooked) {
      res.status(400).json({
        success: false,
        message: "This time slot is already booked",
      });
      return;
    }

    // Create Booking
    const booking = await Booking.create({
      user: req.user?.id,
      service,
      fullName,
      phone,
      email,
      bookingDate,
      bookingTime,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= GET MY BOOKINGS =================

export const getMyBookings = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const bookings = await Booking.find({
      user: req.user?.id,
    })
      .populate("service")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= CANCEL BOOKING =================

export const cancelBooking = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user?.id,
    });

    if (!booking) {
      res.status(404).json({
        success: false,
        message: "Booking not found",
      });
      return;
    }

    booking.status = "Cancelled";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= ADMIN GET ALL BOOKINGS =================

export const getAllBookings = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const bookings = await Booking.find()
      .populate("user", "fullName email phone")
      .populate("service", "title category price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= UPDATE BOOKING STATUS =================

export const updateBookingStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      res.status(404).json({
        success: false,
        message: "Booking not found",
      });
      return;
    }

    booking.status = status;

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};