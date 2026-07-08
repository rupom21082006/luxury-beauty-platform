 import { Request, Response } from "express";
import streamifier from "streamifier";

import cloudinary from "../config/cloudinary.js";
import Portfolio from "../models/Portfolio.js";

// ================= CREATE PORTFOLIO =================

export const createPortfolio = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, category, description } = req.body;

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "Image is required",
      });
      return;
    }

    const file = req.file;

    const result: any = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "rh-beauty-studio/portfolio",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });

    const portfolio = await Portfolio.create({
      title,
      category,
      description,
      image: result.secure_url,
      publicId: result.public_id,
    });

    res.status(201).json({
      success: true,
      message: "Portfolio created successfully",
      portfolio,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= GET ALL PORTFOLIO =================

export const getAllPortfolio = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const portfolios = await Portfolio.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      total: portfolios.length,
      portfolios,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= GET PORTFOLIO BY ID =================

export const getPortfolioById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      portfolio,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= UPDATE PORTFOLIO =================

export const updatePortfolio = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, category, description, isActive } = req.body;

    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
      return;
    }

    if (title) portfolio.title = title;
    if (category) portfolio.category = category;
    if (description) portfolio.description = description;

    if (isActive !== undefined) {
      portfolio.isActive =
        isActive === true || isActive === "true";
    }

    await portfolio.save();

    res.status(200).json({
      success: true,
      message: "Portfolio updated successfully",
      portfolio,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ================= DELETE PORTFOLIO =================

export const deletePortfolio = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
      return;
    }

    if (portfolio.publicId) {
      await cloudinary.uploader.destroy(portfolio.publicId);
    }

    await Portfolio.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Portfolio deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};