"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const Company_1 = __importDefault(require("../models/Company"));
const companiesData_1 = __importDefault(require("./companiesData"));
dotenv_1.default.config();
const seedDatabase = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose_1.default.connect(process.env.MONGO_URI);
        console.log("Clearing existing companies...");
        await Company_1.default.deleteMany({});
        console.log("Inserting new companies...");
        await Company_1.default.insertMany(companiesData_1.default);
        console.log("Seeding completed successfully!");
        process.exit(0);
    }
    catch (err) {
        console.error("Seeding Error:", err);
        process.exit(1);
    }
};
seedDatabase();
