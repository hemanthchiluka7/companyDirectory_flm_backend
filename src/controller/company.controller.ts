import { Request, Response } from "express";
import Company from "../models/Company";

// GET all companies
export const getAllCompanies = async (_req: Request, res: Response) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (error) {
    console.error("Error fetching companies:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET company by ID
export const getCompanyById = async (req: Request, res: Response) => {
  try {
    const company = await Company.findOne({ id: req.params.id });
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }
    res.json(company);
  } catch (error) {
    console.error("Error fetching company:", error);
    res.status(500).json({ message: "Server error" });
  }
};
