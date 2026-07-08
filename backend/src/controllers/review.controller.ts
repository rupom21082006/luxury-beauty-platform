 import { Request, Response } from "express";
import Review from "../models/Review.js";
import Service from "../models/Service.js";
import { AuthRequest } from "../middleware/auth.js";

// ================= CREATE REVIEW =================

export const createReview = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { service, rating, comment } = req.body;

    const serviceExists = await Service.findById(service);

    if (!serviceExists) {
      res.status(404).json({
        success: false,
        message: "Service not found",
      });
      return;
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user?.id,
      service,
    });

    if (alreadyReviewed) {
      res.status(400).json({
        success: false,
        message: "You have already reviewed this service",
      });
      return;
    }

    const review = await Review.create({
      user: req.user?.id,
      service,
      rating,
      comment,
    });

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= GET ALL APPROVED REVIEWS =================

export const getAllReviews = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const reviews = await Review.find({
      isApproved: true,
    })
      .populate("user", "fullName profileImage")
      .populate("service", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= ADMIN GET ALL REVIEWS =================

export const getAdminReviews = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const reviews = await Review.find()
      .populate("user", "fullName email")
      .populate("service", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= APPROVE REVIEW =================

export const approveReview = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        success: false,
        message: "Review not found",
      });
      return;
    }

    review.isApproved = true;

    await review.save();

    res.status(200).json({
      success: true,
      message: "Review approved successfully",
      review,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= DELETE REVIEW =================

export const deleteReview = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        success: false,
        message: "Review not found",
      });
      return;
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};