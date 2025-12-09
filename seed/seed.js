import { connectDB } from "../config/db.js";
import Board from "../models/Board.js";
import Medium from "../models/Medium.js";
import SchoolClass from "../models/SchoolClass.js";
import AcademicYear from "../models/AcademicYear.js";
import Book from "../models/Book.js";

await connectDB();

await Promise.all([
  Board.deleteMany({}),
  Medium.deleteMany({}),
  SchoolClass.deleteMany({}),
  AcademicYear.deleteMany({}),
  Book.deleteMany({})
]);

const [cbse] = await Board.insertMany([{ name: "CBSE" }, { name: "ICSE" }, { name: "State Board" }]);
const [english] = await Medium.insertMany([{ name: "English" }, { name: "Hindi" }, { name: "Gujarati" }]);
await SchoolClass.insertMany(Array.from({ length: 12 }, (_, i) => ({ name: String(i + 1) })));
await AcademicYear.insertMany([{ name: "2024-2025" }, { name: "2025-2026" }]);

await Book.insertMany([
  { book_name: "English Reader", subject: "English", publisher: "ABC Publishers" },
  { book_name: "Mathematics Basics", subject: "Math", publisher: "XYZ Publications" },
  { book_name: "Environmental Studies", subject: "EVS", publisher: "Green Press" }
]);

console.log("Seed completed");
process.exit(0);
