import dotenv from "dotenv";
import mongoose from "mongoose";
import Company from "../models/Company";
import companies from "./companiesData";

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("Clearing existing companies...");
    await Company.deleteMany({});

    console.log("Inserting new companies...");
    await Company.insertMany(companies);

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding Error:", err);
    process.exit(1);
  }
};

seedDatabase();
