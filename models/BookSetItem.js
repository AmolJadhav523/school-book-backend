import mongoose from "mongoose";

const bookSetItemSchema = new mongoose.Schema({
  book_set_id: { type: mongoose.Schema.Types.ObjectId, ref: "BookSet", required: true },
  book_id: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  quantity: { type: Number, required: true, min: 1 }
});

export default mongoose.model("BookSetItem", bookSetItemSchema);
