import mongoose from "mongoose";

const mediumSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

export default mongoose.model("Medium", mediumSchema);
