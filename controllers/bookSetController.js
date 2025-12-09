import BookSet from "../models/BookSet.js";
import BookSetItem from "../models/BookSetItem.js";

export async function createBookSet(req, res) {
  const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

  if (!board_id || !medium_id || !class_id || !year_id || !set_name || !Array.isArray(books) || books.length === 0) {
    return res.status(400).json({ message: "Missing required fields or books list is empty" });
  }

  const set = await BookSet.create({ board_id, medium_id, class_id, year_id, set_name });

  const items = books.map(b => ({
    book_set_id: set._id,
    book_id: b.book_id,
    quantity: b.quantity ?? 1
  }));
  await BookSetItem.insertMany(items);

  return res.status(201).json({ message: "Book set created", id: set._id });
}

export async function getBookSets(req, res) {
  const { board_id, medium_id, class_id, year_id } = req.query;
  const filter = {};
  if (board_id) filter.board_id = board_id;
  if (medium_id) filter.medium_id = medium_id;
  if (class_id) filter.class_id = class_id;
  if (year_id) filter.year_id = year_id;

  const sets = await BookSet.find(filter)
    .populate("board_id", "name")
    .populate("medium_id", "name")
    .populate("class_id", "name")
    .populate("year_id", "name")
    .sort({ createdAt: -1 });

  return res.json(sets);
}

export async function getBookSetById(req, res) {
  const { id } = req.params;
  const set = await BookSet.findById(id)
    .populate("board_id", "name")
    .populate("medium_id", "name")
    .populate("class_id", "name")
    .populate("year_id", "name");

  if (!set) return res.status(404).json({ message: "Book set not found" });

  const items = await BookSetItem.find({ book_set_id: id })
    .populate("book_id", "book_name subject publisher")
    .sort({ "book_id.subject": 1 });

  return res.json({ set, items });
}

export async function updateBookSet(req, res) {
  const { id } = req.params;
  const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

  const set = await BookSet.findById(id);
  if (!set) return res.status(404).json({ message: "Book set not found" });

  set.board_id = board_id ?? set.board_id;
  set.medium_id = medium_id ?? set.medium_id;
  set.class_id = class_id ?? set.class_id;
  set.year_id = year_id ?? set.year_id;
  set.set_name = set_name ?? set.set_name;
  await set.save();

  if (Array.isArray(books)) {
    await BookSetItem.deleteMany({ book_set_id: id });
    const items = books.map(b => ({
      book_set_id: id,
      book_id: b.book_id,
      quantity: b.quantity ?? 1
    }));
    if (items.length) await BookSetItem.insertMany(items);
  }

  return res.json({ message: "Book set updated" });
}

export async function deleteBookSet(req, res) {
  const { id } = req.params;
  await BookSetItem.deleteMany({ book_set_id: id });
  await BookSet.findByIdAndDelete(id);
  return res.json({ message: "Book set deleted" });
}
