import mongoose from "mongoose";

const academicYearSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }  // "2024-2025"
});

export default mongoose.model("AcademicYear", academicYearSchema);
