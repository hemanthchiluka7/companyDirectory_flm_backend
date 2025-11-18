"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const CompanySchema = new mongoose_1.default.Schema({
    id: { type: String, required: true, unique: true },
    name: String,
    category: String,
    services: [String],
    type: String,
    industry: String,
    email: String,
    phone: String,
    address: String,
    foundedYear: Number,
    employees: Number,
    website: String,
    description: String
}, { timestamps: true });
exports.default = mongoose_1.default.model("Company", CompanySchema);
