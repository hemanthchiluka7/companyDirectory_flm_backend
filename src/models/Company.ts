import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema(
  {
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
  },
  { timestamps: true }
);

export default mongoose.model("Company", CompanySchema);
