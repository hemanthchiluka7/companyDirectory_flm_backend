"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCompanyById = exports.getAllCompanies = void 0;
const Company_1 = __importDefault(require("../models/Company"));
// GET all companies
const getAllCompanies = async (_req, res) => {
    try {
        const companies = await Company_1.default.find();
        res.json(companies);
    }
    catch (error) {
        console.error("Error fetching companies:", error);
        res.status(500).json({ message: "Server error" });
    }
};
exports.getAllCompanies = getAllCompanies;
// GET company by ID
const getCompanyById = async (req, res) => {
    try {
        const company = await Company_1.default.findOne({ id: req.params.id });
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.json(company);
    }
    catch (error) {
        console.error("Error fetching company:", error);
        res.status(500).json({ message: "Server error" });
    }
};
exports.getCompanyById = getCompanyById;
