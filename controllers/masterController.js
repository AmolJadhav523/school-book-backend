import Board from "../models/Board.js";
import Medium from "../models/Medium.js";
import ClassModel from "../models/SchoolClass.js";
import AcademicYear from "../models/AcademicYear.js";
import Book from "../models/Book.js";

export const createBoards = async (req, res) => {
  try {
    const boards = await Board.insertMany(req.body);
    res.status(201).json(boards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBoards = async (req, res) => {
  const boards = await Board.find();
  res.json(boards);
};

// Repeat similar functions for Medium, Class, AcademicYear, Book
export const createMediums = async (req, res) => {
  const mediums = await Medium.insertMany(req.body);
  res.status(201).json(mediums);
};

export const getMediums = async (req, res) => {
  const mediums = await Medium.find();
  res.json(mediums);
};

export const createClasses = async (req, res) => {
  const classes = await ClassModel.insertMany(req.body);
  res.status(201).json(classes);
};

export const getClasses = async (req, res) => {
  const classes = await ClassModel.find();
  res.json(classes);
};

export const createAcademicYears = async (req, res) => {
  const years = await AcademicYear.insertMany(req.body);
  res.status(201).json(years);
};

export const getAcademicYears = async (req, res) => {
  const years = await AcademicYear.find();
  res.json(years);
};

export const createBooks = async (req, res) => {
  const books = await Book.insertMany(req.body);
  res.status(201).json(books);
};

export const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};
