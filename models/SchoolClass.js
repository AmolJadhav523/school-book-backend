import mongoose from "mongoose";

const schoolClassSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }  // "1".."12" or "Nursery" etc.
});

export default mongoose.model("SchoolClass", schoolClassSchema);
